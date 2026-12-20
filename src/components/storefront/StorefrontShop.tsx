import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { getSiteCopy } from '../../data/siteCopy';
import { buildProductTagBadges } from '../../data/shopTags';
import {
  addCartLine,
  createCart,
  fetchCart,
  fetchCollectionProducts,
  fetchGlobalProducts,
  filterProductsLocally,
  isStorefrontConfigured,
  removeCartLine,
  updateCartBuyerIdentity,
  updateCartLine,
  type Cart,
  type Product,
  type StorefrontConfig,
  type StorefrontCountryCode,
} from '../../lib/shopifyStorefront';
import {
  DEFAULT_STOREFRONT_COUNTRY,
  clearStoredCartId,
  formatStorefrontMoney,
  getStorefrontMarkets,
  persistCartId,
  readStoredCartId,
  resolveInitialStorefrontCountry,
} from '../../lib/storefrontMarkets';
import type { Locale } from '../../utils/paths';

interface FilterItem {
  slug: string;
  label: string;
  collectionId?: string;
  isDefault?: boolean;
}

interface StorefrontShopProps {
  themeCollections: FilterItem[];
  creatorFilters: FilterItem[];
  config: StorefrontConfig;
  downIconSrc: string;
  locale?: Locale;
}

type FilterMode = 'theme' | 'creator';

const PAGE_SIZE = 24;
const FILTERED_SEARCH_SIZE = 100;

function formatProductPrice(product: Product) {
  const min = product.priceRange.minVariantPrice;
  const max = product.priceRange.maxVariantPrice;

  if (min.amount === max.amount && min.currencyCode === max.currencyCode) {
    return formatStorefrontMoney(min);
  }

  return `${formatStorefrontMoney(min)} – ${formatStorefrontMoney(max)}`;
}

function firstAvailableVariant(product: Product) {
  return product.variants.find((variant) => variant.availableForSale) || product.variants[0] || null;
}

function ProductTagList({
  tags,
  locale,
  ariaLabel,
}: {
  tags?: string[];
  locale: Locale;
  ariaLabel: string;
}) {
  const badges = buildProductTagBadges(tags || []);
  if (!badges.length) return null;

  return (
    <div className="storefront-tags" aria-label={ariaLabel}>
      {badges.map((tag) => {
        const displayLabel =
          locale === 'en' ? tag.displayEn : locale === 'ja' ? tag.displayJa : tag.displayCn;
        return (
          <span
            key={`${tag.category}-${tag.sourceTag}`}
            className={`storefront-tag storefront-tag-${tag.category.toLowerCase()}`}
            style={{ '--tag-color': tag.color } as React.CSSProperties}
            title={`${tag.displayEn} / ${tag.displayJa} / ${tag.displayCn}`}
          >
            {tag.category === 'Creator' && <i aria-hidden="true" />}
            <span>{displayLabel}</span>
          </span>
        );
      })}
    </div>
  );
}

export default function StorefrontShop({
  themeCollections,
  creatorFilters,
  config,
  downIconSrc,
  locale = 'zh',
}: StorefrontShopProps) {
  const shopCopy = useMemo(() => getSiteCopy(locale).shop, [locale]);
  const markets = useMemo(() => getStorefrontMarkets(locale), [locale]);

  const [filterMode, setFilterModeState] = useState<FilterMode>('theme');
  const [countryCode, setCountryCode] = useState<StorefrontCountryCode>(DEFAULT_STOREFRONT_COUNTRY);
  const [marketReady, setMarketReady] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedSlug, setSelectedSlug] = useState('all');
  const [searchInput, setSearchInput] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const listEnd = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState(shopCopy.statusLoading);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [activeImageUrl, setActiveImageUrl] = useState('');
  const [selectedVariantId, setSelectedVariantId] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [cart, setCart] = useState<Cart | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartBusy, setCartBusy] = useState(false);
  const [cartMessage, setCartMessage] = useState('');
  const productRequestId = useRef(0);
  const cartInitialized = useRef(false);

  const filterSets = useMemo(
    () => ({
      theme: themeCollections,
      creator: creatorFilters,
    }),
    [themeCollections, creatorFilters],
  );

  const activeFilters = filterSets[filterMode];
  const activeFilter = activeFilters.find((filter) => filter.slug === selectedSlug) || activeFilters[0];
  const isAllFilter = !activeFilter || activeFilter.slug === 'all';
  const selectedVariant = activeProduct?.variants.find((variant) => variant.id === selectedVariantId) || null;
  const configured = isStorefrontConfigured(config);

  useEffect(() => {
    setCountryCode(resolveInitialStorefrontCountry(window.location));
    setMarketReady(true);
  }, []);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => setSearchTerm(searchInput.trim()), 250);
    return () => window.clearTimeout(timeoutId);
  }, [searchInput]);

  const loadProducts = useCallback(
    async (after?: string) => {
      if (!marketReady) return;

      const requestId = ++productRequestId.current;
      if (!after) {
        setProducts([]);
        setNextCursor(null);
      }
      setError('');
      if (!configured) {
        setLoading(false);
        setStatus('');
        setError(shopCopy.errorNotConfigured);
        return;
      }

      const collectionId = activeFilter?.collectionId;
      if (!isAllFilter && !collectionId) {
        setLoading(false);
        setStatus(shopCopy.statusPreparing);
        return;
      }

      setLoading(true);
      setStatus(after ? '' : searchTerm ? shopCopy.statusSearching : shopCopy.statusLoading);

      try {
        const result = isAllFilter || !collectionId
          ? await fetchGlobalProducts(config, { first: PAGE_SIZE, after, search: searchTerm, countryCode })
          : await fetchCollectionProducts(config, {
              collectionId, first: searchTerm ? FILTERED_SEARCH_SIZE : PAGE_SIZE, after, countryCode,
            });
        if (requestId !== productRequestId.current) return;
        const items = !isAllFilter && searchTerm
          ? filterProductsLocally(result.products, searchTerm)
          : result.products;
        const { hasNextPage, endCursor } = result.pageInfo;
        setNextCursor(hasNextPage && endCursor && endCursor !== after ? endCursor : null);
        setProducts((current) => {
          if (!after) return items;
          const seen = new Set(current.map((item) => item.id));
          return [...current, ...items.filter((item) => !seen.has(item.id))];
        });
        setStatus('');
      } catch (shopifyError) {
        if (requestId !== productRequestId.current) return;
        setStatus('');
        setError(shopifyError instanceof Error ? shopifyError.message : shopCopy.errorLoadFailed);
      } finally {
        if (requestId === productRequestId.current) setLoading(false);
      }
    },
    [activeFilter, config, configured, countryCode, isAllFilter, marketReady, searchTerm, shopCopy],
  );

  useEffect(() => {
    void loadProducts();
    return () => {
      productRequestId.current++;
    };
  }, [loadProducts]);

  useEffect(() => {
    const end = listEnd.current;
    if (!end || !nextCursor || loading || error || typeof IntersectionObserver === 'undefined') return;

    // Ignore queued notifications after a filter change or another request.
    let active = true;
    const observer = new IntersectionObserver((entries) => {
      if (!active || !entries.some((entry) => entry.isIntersecting)) return;
      active = false;
      observer.disconnect();
      void loadProducts(nextCursor);
    }, { rootMargin: '0px 0px 200px' });
    observer.observe(end);
    return () => {
      active = false;
      observer.disconnect();
    };
  }, [nextCursor, loading, error, loadProducts]);

  useEffect(() => {
    if (!configured || !marketReady || cartInitialized.current) return;
    cartInitialized.current = true;
    let cancelled = false;
    const storedCartId = readStoredCartId(window.localStorage, countryCode);
    setCart(null);
    if (!storedCartId) return;

    const loadCart = async () => {
      try {
        let loadedCart = await fetchCart(config, storedCartId);
        if (cancelled) return;
        if (!loadedCart) {
          clearStoredCartId(window.localStorage);
          return;
        }

        if (loadedCart.buyerIdentityCountryCode !== countryCode) {
          loadedCart = await updateCartBuyerIdentity(config, loadedCart.id, countryCode);
        }
        if (cancelled) return;

        persistCartId(window.localStorage, loadedCart.id);
        setCart(loadedCart);
      } catch {
        if (!cancelled) {
          clearStoredCartId(window.localStorage);
          setCartMessage(shopCopy.errorCartMarketReset);
        }
      }
    };

    loadCart();

    return () => {
      cancelled = true;
    };
  }, [config, configured, countryCode, marketReady, shopCopy]);

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent('masta-dan:cart-updated', {
        detail: {
          quantity: cart?.totalQuantity || 0,
          hasItems: Boolean(cart?.lines.length),
        },
      }),
    );
  }, [cart?.totalQuantity, cart?.lines.length]);

  useEffect(() => {
    const handleCartRequest = () => {
      if (cart?.lines.length) {
        setCartOpen(true);
        return;
      }

      document.querySelector('.storefront-shop')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    window.addEventListener('masta-dan:cart-requested', handleCartRequest);
    return () => window.removeEventListener('masta-dan:cart-requested', handleCartRequest);
  }, [cart?.lines.length]);

  const setFilterMode = (nextMode: FilterMode) => {
    setFilterModeState(nextMode);
    setSelectedSlug('all');
    setSearchInput('');
    setSearchTerm('');
    setDropdownOpen(false);
  };

  const selectMarket = async (nextCountryCode: StorefrontCountryCode) => {
    if (nextCountryCode === countryCode || cartBusy) return;
    const previousCountryCode = countryCode;
    setCountryCode(nextCountryCode);
    setCartOpen(false);
    setCartMessage('');
    closeProduct();

    if (!cart) return;
    setCartBusy(true);
    try {
      const updatedCart = await updateCartBuyerIdentity(config, cart.id, nextCountryCode);
      persistCartId(window.localStorage, updatedCart.id);
      setCart(updatedCart);
    } catch (cartError) {
      setCountryCode(previousCountryCode);
      setCartMessage(cartError instanceof Error ? cartError.message : shopCopy.errorCartMarketSwitch);
    } finally {
      setCartBusy(false);
    }
  };

  const openProduct = (product: Product) => {
    const variant = firstAvailableVariant(product);
    const image = variant?.image?.url || product.images[0]?.url || product.featuredImage?.url || '';
    setActiveProduct(product);
    setSelectedVariantId(variant?.id || '');
    setActiveImageUrl(image);
    setQuantity(1);
  };

  const closeProduct = () => {
    setActiveProduct(null);
    setSelectedVariantId('');
    setActiveImageUrl('');
    setQuantity(1);
  };

  const persistCart = (nextCart: Cart) => {
    persistCartId(window.localStorage, nextCart.id);
    setCart(nextCart);
  };

  const addSelectedToCart = async () => {
    if (!selectedVariant || !selectedVariant.availableForSale) return;
    setCartBusy(true);
    setCartMessage('');

    const line = {
      merchandiseId: selectedVariant.id,
      quantity: Math.max(1, quantity),
    };

    try {
      const nextCart = cart
        ? await addCartLine(config, cart.id, line)
        : await createCart(config, line, countryCode);
      persistCart(nextCart);
      setCartOpen(true);
      closeProduct();
    } catch {
      try {
        clearStoredCartId(window.localStorage);
        const nextCart = await createCart(config, line, countryCode);
        persistCart(nextCart);
        setCartOpen(true);
        closeProduct();
      } catch (cartError) {
        setCartMessage(cartError instanceof Error ? cartError.message : shopCopy.errorCartAdd);
      }
    } finally {
      setCartBusy(false);
    }
  };

  const changeCartQuantity = async (lineId: string, nextQuantity: number) => {
    if (!cart) return;
    setCartBusy(true);
    setCartMessage('');

    try {
      const nextCart =
        nextQuantity <= 0
          ? await removeCartLine(config, cart.id, lineId)
          : await updateCartLine(config, cart.id, lineId, nextQuantity);
      persistCart(nextCart);
    } catch (cartError) {
      setCartMessage(cartError instanceof Error ? cartError.message : shopCopy.errorCartUpdate);
    } finally {
      setCartBusy(false);
    }
  };

  const filterModeLabel = filterMode === 'theme' ? shopCopy.filterByTheme : shopCopy.filterByCreator;
  const searchPlaceholder = isAllFilter
    ? shopCopy.searchAllPlaceholder
    : shopCopy.searchFilterPlaceholder.replace('{filter}', activeFilter?.label || '');

  return (
    <section className="section shell shopify-buy-section storefront-shop" aria-label={shopCopy.sectionAria}>
      <div className="shop-filter-panel reveal is-visible" aria-label={shopCopy.filtersAria}>
        <div className="storefront-market-row">
          <span className="storefront-market-caption">{shopCopy.regionCaption}</span>
          <div className="storefront-market-switch" role="group" aria-label={shopCopy.regionGroupAria}>
            {markets.map((market) => (
              <button
                key={market.countryCode}
                className="storefront-market-option"
                type="button"
                aria-pressed={countryCode === market.countryCode}
                disabled={!marketReady || cartBusy}
                onClick={() => selectMarket(market.countryCode)}
              >
                <span>{market.countryLabel}</span>
                <strong>{market.currencyLabel}</strong>
              </button>
            ))}
          </div>
        </div>

        <div
          className={`storefront-market-notice${countryCode === 'TW' ? ' is-visible' : ''}`}
          role="note"
          aria-hidden={countryCode !== 'TW'}
        >
          <div>
            <p>
              {shopCopy.twNoticeBefore}
              <button
                className="storefront-market-option storefront-market-notice-action"
                type="button"
                disabled={countryCode !== 'TW' || !marketReady || cartBusy}
                tabIndex={countryCode === 'TW' ? 0 : -1}
                onClick={() => selectMarket('HK')}
              >
                <span>{shopCopy.hkLabel}</span>
                <strong>HK$</strong>
              </button>
              {shopCopy.twNoticeAfter}
            </p>
          </div>
        </div>

        <div className={`shop-filter-dropdown${dropdownOpen ? ' is-open' : ''}`} data-shop-filter-dropdown>
          <button
            className="shop-filter-trigger"
            type="button"
            aria-expanded={dropdownOpen}
            aria-controls="storefront-filter-menu"
            onClick={() => setDropdownOpen((open) => !open)}
          >
            <span>{filterModeLabel}</span>
            <img src={downIconSrc} alt="" aria-hidden="true" />
          </button>

          <div className="shop-filter-menu" id="storefront-filter-menu" role="listbox" hidden={!dropdownOpen}>
            <button
              className={`shop-filter-option${filterMode === 'theme' ? ' is-active' : ''}`}
              type="button"
              role="option"
              aria-selected={filterMode === 'theme'}
              onClick={() => setFilterMode('theme')}
            >
              {shopCopy.filterByTheme}
            </button>
            <button
              className={`shop-filter-option${filterMode === 'creator' ? ' is-active' : ''}`}
              type="button"
              role="option"
              aria-selected={filterMode === 'creator'}
              onClick={() => setFilterMode('creator')}
            >
              {shopCopy.filterByCreator}
            </button>
          </div>
        </div>

        <div className="shop-filter-buttons" role="group" aria-label={filterModeLabel}>
          {activeFilters.map((filter) => (
            <button
              key={filter.slug}
              className="shop-filter-button"
              type="button"
              aria-pressed={selectedSlug === filter.slug}
              onClick={() => setSelectedSlug(filter.slug)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <label className="storefront-search">
          <span>{shopCopy.searchLabel}</span>
          <input
            value={searchInput}
            onChange={(event) => setSearchInput(event.currentTarget.value)}
            type="search"
            placeholder={searchPlaceholder}
          />
        </label>
      </div>

      <div className="shopify-buy-panel reveal is-visible storefront-panel" style={{ '--delay': '90ms' } as React.CSSProperties}>
        {!configured && (
          <div className="storefront-config-warning">
            <strong>{shopCopy.configWarningTitle}</strong>
            <p>{shopCopy.configWarningBody}</p>
          </div>
        )}

        {error && !nextCursor && <p className="shopify-status is-error">{error}</p>}
        {status && !error && <p className="shopify-status">{status}</p>}
        {!status && !error && !loading && !nextCursor && !products.length && <p className="shopify-status">{shopCopy.statusEmpty}</p>}

        <div className="storefront-grid" aria-busy={loading}>
          {products.map((product) => {
            const image = product.featuredImage || product.images[0];
            return (
              <article className="storefront-card" key={product.id}>
                <button className="storefront-card-image" type="button" onClick={() => openProduct(product)}>
                  {image ? <img src={image.url} alt={image.altText || product.title} loading="lazy" /> : <span>{shopCopy.imagePending}</span>}
                  {!product.availableForSale && <em>{shopCopy.soldOut}</em>}
                </button>
                <h2>{product.title}</h2>
                <p>{formatProductPrice(product)}</p>
                <button className="primary-button storefront-card-button" type="button" onClick={() => openProduct(product)}>
                  {shopCopy.viewDetails}
                </button>
              </article>
            );
          })}
        </div>

        {nextCursor && (
          <div className="storefront-load-more" ref={listEnd} role="status">
            {loading ? shopCopy.statusLoadingMore : (error || typeof IntersectionObserver === 'undefined') && (
              <div>
                {error && <p className="shopify-status is-error">{error}</p>}
                <button className="primary-button" type="button" onClick={() => loadProducts(nextCursor)}>
                  {error ? shopCopy.retry : shopCopy.loadMore}
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {activeProduct && (
        <div className="storefront-overlay" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && closeProduct()}>
          <section className="storefront-modal" role="dialog" aria-modal="true" aria-labelledby="storefront-product-title">
            <button className="storefront-close" type="button" onClick={closeProduct} aria-label={shopCopy.closeProductAria}>
              ×
            </button>
            <div className="storefront-modal-body">
              <div className="storefront-modal-gallery">
                {activeImageUrl ? <img src={activeImageUrl} alt={activeProduct.title} /> : <div className="storefront-image-placeholder">{shopCopy.imagePending}</div>}
                {activeProduct.images.length > 1 && (
                  <div className="storefront-thumbs">
                    {activeProduct.images.map((image) => (
                      <button
                        key={image.url}
                        type="button"
                        className={activeImageUrl === image.url ? 'is-active' : ''}
                        onClick={() => setActiveImageUrl(image.url)}
                      >
                        <img src={image.url} alt={image.altText || activeProduct.title} />
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <div className="storefront-modal-copy">
                <h2 id="storefront-product-title">{activeProduct.title}</h2>
                <ProductTagList tags={activeProduct.tags} locale={locale} ariaLabel={shopCopy.productTagsAria} />
                <p className="storefront-price">{selectedVariant ? formatStorefrontMoney(selectedVariant.price) : formatProductPrice(activeProduct)}</p>
                {activeProduct.descriptionHtml ? (
                  <div className="storefront-description" dangerouslySetInnerHTML={{ __html: activeProduct.descriptionHtml }} />
                ) : (
                  activeProduct.description && <p className="storefront-description">{activeProduct.description}</p>
                )}

                {activeProduct.variants.length > 1 && (
                  <label className="storefront-select">
                    <span>{shopCopy.variantLabel}</span>
                    <select
                      value={selectedVariantId}
                      onChange={(event) => {
                        const nextVariant = activeProduct.variants.find((variant) => variant.id === event.currentTarget.value);
                        setSelectedVariantId(event.currentTarget.value);
                        if (nextVariant?.image?.url) setActiveImageUrl(nextVariant.image.url);
                      }}
                    >
                      {activeProduct.variants.map((variant) => (
                        <option key={variant.id} value={variant.id} disabled={!variant.availableForSale}>
                          {variant.title}
                          {!variant.availableForSale ? ` — ${shopCopy.soldOut}` : ''}
                        </option>
                      ))}
                    </select>
                  </label>
                )}

                <label className="storefront-quantity">
                  <span>{shopCopy.quantityLabel}</span>
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(event) => setQuantity(Math.max(1, Number(event.currentTarget.value) || 1))}
                  />
                </label>

                <button
                  className="primary-button storefront-add"
                  type="button"
                  disabled={!selectedVariant?.availableForSale || cartBusy}
                  onClick={addSelectedToCart}
                >
                  {!selectedVariant?.availableForSale
                    ? shopCopy.soldOut
                    : cartBusy
                      ? shopCopy.addingToCart
                      : shopCopy.addToCart}
                </button>
                {cartMessage && <p className="shopify-status is-error">{cartMessage}</p>}
              </div>
            </div>
          </section>
        </div>
      )}

      <div className={`storefront-cart-shell${cartOpen ? ' is-open' : ''}`} aria-hidden={!cartOpen}>
        <button className="storefront-cart-backdrop" type="button" onClick={() => setCartOpen(false)} aria-label={shopCopy.closeCartAria} />
        <aside className="storefront-cart-drawer" aria-label={shopCopy.cartTitle}>
          <div className="storefront-cart-header">
            <h2>{shopCopy.cartTitle}</h2>
            <button type="button" onClick={() => setCartOpen(false)} aria-label={shopCopy.closeCartAria}>
              ×
            </button>
          </div>

          {!cart?.lines.length ? (
            <p className="storefront-empty-cart">{shopCopy.emptyCart}</p>
          ) : (
            <div className="storefront-cart-lines">
              {cart.lines.map((line) => (
                <article className="storefront-cart-line" key={line.id}>
                  {line.image && <img src={line.image.url} alt={line.image.altText || line.title} />}
                  <div>
                    <h3>{line.title}</h3>
                    {line.variantTitle && <p>{line.variantTitle}</p>}
                    <strong>{formatStorefrontMoney(line.lineTotal)}</strong>
                    <div className="storefront-cart-qty">
                      <button type="button" disabled={cartBusy} onClick={() => changeCartQuantity(line.id, line.quantity - 1)}>
                        −
                      </button>
                      <span>{line.quantity}</span>
                      <button type="button" disabled={cartBusy} onClick={() => changeCartQuantity(line.id, line.quantity + 1)}>
                        +
                      </button>
                      <button type="button" disabled={cartBusy} onClick={() => changeCartQuantity(line.id, 0)}>
                        {shopCopy.remove}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {cartMessage && <p className="shopify-status is-error">{cartMessage}</p>}

          <div className="storefront-cart-footer">
            <div>
              <span>{shopCopy.subtotal}</span>
              <strong>{formatStorefrontMoney(cart?.subtotal)}</strong>
            </div>
            <a className={`primary-button${!cart?.checkoutUrl ? ' is-disabled' : ''}`} href={cart?.checkoutUrl || '#'} rel="noopener noreferrer">
              {shopCopy.checkout}
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
