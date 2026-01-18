// Data Manager with VNAppMob API Integration
import { fetchGoldSJC, fetchGoldDOJI, fetchExchangeRate, fetchVnIndex, fetchBitcoin } from './vnappmobApi';
import { fetchOfficialNews } from './connectors';
import { MOCK_MARKETS, MOCK_NEWS, MOCK_TIMELINE } from './mockData';

const CACHE_KEY_MARKETS = 'fin_macro_markets_v7';
const CACHE_KEY_NEWS = 'fin_macro_news_v7';
const CACHE_DURATION_FRESH = 1000 * 60 * 5; // 5 minutes
const CACHE_DURATION_STALE = 1000 * 60 * 60 * 24; // 24 hours

// Helper to manage localStorage cache
const getCache = (key) => {
    const stored = localStorage.getItem(key);
    if (!stored) return { data: null, isFresh: false, isStale: false };

    try {
        const parsed = JSON.parse(stored);
        const age = Date.now() - parsed.timestamp;

        return {
            data: parsed.data,
            isFresh: age < CACHE_DURATION_FRESH,
            isStale: age < CACHE_DURATION_STALE,
            age: Math.floor(age / 1000)
        };
    } catch (e) {
        return { data: null, isFresh: false, isStale: false };
    }
};

const setCache = (key, data) => {
    try {
        localStorage.setItem(key, JSON.stringify({
            timestamp: Date.now(),
            data
        }));
    } catch (e) {
        console.error('Cache write failed:', e);
    }
};

// Calculate change from previous day
const calculateChange = (current, previous) => {
    if (!previous || previous === 0) return { change_abs: 0, change_pct: 0 };
    const change_abs = current - previous;
    const change_pct = change_abs / previous;
    return { change_abs, change_pct };
};

export const fetchData = async () => {
    console.log('🔄 Starting data fetch with VNAppMob API...');

    // ========== MARKETS DATA ==========
    let marketData = [];
    const cachedMarkets = getCache(CACHE_KEY_MARKETS);

    try {
        console.log('📊 Fetching market data from APIs...');

        // Fetch all market data in parallel
        const [goldSJC, fx, vnIndex, btc] = await Promise.allSettled([
            fetchGoldSJC(),
            fetchExchangeRate(),
            fetchVnIndex(),
            fetchBitcoin()
        ]);

        // Find corresponding mock data for fallback
        const sjcMock = MOCK_MARKETS.find(m => m.symbol === 'SJC');
        const usdMock = MOCK_MARKETS.find(m => m.symbol === 'USDVND');
        const vnindexMock = MOCK_MARKETS.find(m => m.symbol === 'VNINDEX');
        const btcMock = MOCK_MARKETS.find(m => m.symbol === 'BTCUSD');

        // Process Gold SJC
        if (goldSJC.status === 'fulfilled' && goldSJC.value) {
            const { price, timestamp, source } = goldSJC.value;
            const prevPrice = sjcMock.history[sjcMock.history.length - 2] || price * 0.995;
            const changes = calculateChange(price, prevPrice);

            marketData.push({
                id: 'official_sjc',
                symbol: 'SJC',
                name: 'Vàng SJC',
                type: 'Commodity',
                price,
                currency: 'VND',
                ...changes,
                timestamp,
                source: { name: source, url: 'https://sjc.com.vn' },
                isLive: true
            });
            console.log(`  ✅ SJC: ${price.toLocaleString()} VND`);
        } else {
            console.log(`  ⚠️ SJC: Using fallback`);
            marketData.push({ ...sjcMock, isMock: true });
        }

        // Process USD/VND
        if (fx.status === 'fulfilled' && fx.value) {
            const { price, timestamp, source } = fx.value;
            const prevPrice = usdMock.history[usdMock.history.length - 2] || price * 0.999;
            const changes = calculateChange(price, prevPrice);

            marketData.push({
                id: 'sbv_usdvnd',
                symbol: 'USDVND',
                name: 'USD/VND',
                type: 'FX',
                price,
                currency: 'VND',
                ...changes,
                timestamp,
                source: { name: source, url: 'https://sbv.gov.vn' },
                isLive: true
            });
            console.log(`  ✅ USD/VND: ${price.toLocaleString()} VND`);
        } else {
            console.log(`  ⚠️ USD/VND: Using fallback`);
            marketData.push({ ...usdMock, isMock: true });
        }

        // Process VN-Index
        if (vnIndex.status === 'fulfilled' && vnIndex.value) {
            const { price, changePercent, timestamp, source } = vnIndex.value;

            marketData.push({
                id: 'hose_vnindex',
                symbol: 'VNINDEX',
                name: 'VN-Index',
                type: 'Index',
                price,
                currency: 'pts',
                change_abs: vnIndex.value.change || 0,
                change_pct: changePercent || 0,
                timestamp,
                source: { name: source, url: 'https://hsx.vn' },
                isLive: true
            });
            console.log(`  ✅ VN-Index: ${price.toFixed(2)} pts`);
        } else {
            console.log(`  ⚠️ VN-Index: Using fallback`);
            marketData.push({ ...vnindexMock, isMock: true });
        }

        // Process Bitcoin
        if (btc.status === 'fulfilled' && btc.value) {
            const { price, changePercent, timestamp, source } = btc.value;
            const change_abs = price * changePercent;

            marketData.push({
                id: 'binance_btc',
                symbol: 'BTCUSD',
                name: 'Bitcoin',
                type: 'Crypto',
                price,
                currency: 'USD',
                change_abs,
                change_pct: changePercent,
                timestamp,
                source: { name: source, url: 'https://coingecko.com' },
                isLive: true
            });
            console.log(`  ✅ Bitcoin: $${price.toLocaleString()}`);
        } else {
            console.log(`  ⚠️ Bitcoin: Using fallback`);
            marketData.push({ ...btcMock, isMock: true });
        }

        // Count live data
        const liveCount = marketData.filter(m => m.isLive).length;
        console.log(`✅ Got ${liveCount}/4 live market prices`);

        if (liveCount > 0) {
            setCache(CACHE_KEY_MARKETS, marketData);
        }

    } catch (e) {
        console.error('❌ Market data fetch failed:', e);

        // Fallback chain: Cache → Mock
        if (cachedMarkets.data) {
            console.log(`📦 Using cached markets`);
            marketData = cachedMarkets.data;
        } else {
            console.log('📦 Using mock markets');
            marketData = MOCK_MARKETS;
        }
    }

    // ========== NEWS DATA ==========
    let newsData = [];
    const cachedNews = getCache(CACHE_KEY_NEWS);

    try {
        console.log('📰 Fetching news from RSS feeds...');

        // Try to fetch real news from RSS feeds
        const rssNews = await fetchOfficialNews();

        if (rssNews && rssNews.length > 0) {
            newsData = rssNews;
            setCache(CACHE_KEY_NEWS, newsData);
            console.log(`✅ Got ${newsData.length} news articles from RSS`);
        } else if (cachedNews.data && cachedNews.isStale) {
            // Use stale cache if RSS fetch returns empty
            console.log('📦 Using cached news');
            newsData = cachedNews.data;
        } else {
            // Fallback to mock news
            console.log('📦 Using mock news (RSS fetch returned empty)');
            newsData = [...MOCK_NEWS];
        }
    } catch (error) {
        console.error('❌ News fetch failed:', error);

        // Fallback chain: Cache → Mock
        if (cachedNews.data) {
            console.log('📦 Using cached news (fetch failed)');
            newsData = cachedNews.data;
        } else {
            console.log('📦 Using mock news (fetch failed, no cache)');
            newsData = [...MOCK_NEWS];
        }
    }

    // Sort by published date
    newsData.sort((a, b) => new Date(b.published_at) - new Date(a.published_at));

    return {
        markets: marketData,
        news: newsData,
        timeline: MOCK_TIMELINE
    };
};

// Force refresh all data
export const forceRefresh = async () => {
    localStorage.removeItem(CACHE_KEY_MARKETS);
    localStorage.removeItem(CACHE_KEY_NEWS);
    return fetchData();
};
