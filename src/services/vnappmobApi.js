// VNAppMob API Connector with Auto Key Refresh
// API Documentation: https://vapi.vnappmob.com/gold.v2.html

const VNAPPMOB_KEY_CACHE = 'vnappmob_api_key';
const VNAPPMOB_KEY_EXPIRY = 'vnappmob_key_expiry';

// Get or refresh API key
const getVNAppMobKey = async (forceRefresh = false) => {
    const cachedKey = localStorage.getItem(VNAPPMOB_KEY_CACHE);
    const expiry = localStorage.getItem(VNAPPMOB_KEY_EXPIRY);

    // Check if we have a valid cached key
    if (!forceRefresh && cachedKey && expiry) {
        const expiryDate = new Date(parseInt(expiry));
        const now = new Date();

        // If key is still valid (with 1 day buffer)
        if (expiryDate > new Date(now.getTime() + 24 * 60 * 60 * 1000)) {
            console.log('🔑 Using cached VNAppMob API key');
            return cachedKey;
        }
    }

    // Request new key
    console.log('🔄 Requesting new VNAppMob API key...');
    try {
        const response = await fetch('https://api.vnappmob.com/api/request_api_key?scope=gold');
        const data = await response.json();

        if (data.results) {
            const newKey = data.results;

            // Key expires in 15 days, store expiry
            const expiryTime = Date.now() + (14 * 24 * 60 * 60 * 1000); // 14 days to be safe
            localStorage.setItem(VNAPPMOB_KEY_CACHE, newKey);
            localStorage.setItem(VNAPPMOB_KEY_EXPIRY, expiryTime.toString());

            console.log('✅ New VNAppMob API key obtained, expires:', new Date(expiryTime).toLocaleDateString());
            return newKey;
        }
    } catch (error) {
        console.error('❌ Failed to get VNAppMob API key:', error);
    }

    return cachedKey; // Return cached key as fallback
};

// Fetch with auto key refresh on 403
const fetchWithAuth = async (url, apiKey) => {
    const response = await fetch(url, {
        headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Accept': 'application/json',
        }
    });

    if (response.status === 403) {
        // Key expired, get new one and retry
        console.log('⚠️ API key expired, refreshing...');
        const newKey = await getVNAppMobKey(true);

        if (newKey) {
            const retryResponse = await fetch(url, {
                headers: {
                    'Authorization': `Bearer ${newKey}`,
                    'Accept': 'application/json',
                }
            });
            return retryResponse;
        }
    }

    return response;
};

// ========== GOLD PRICE APIs ==========

export const fetchGoldSJC = async () => {
    try {
        const apiKey = await getVNAppMobKey();
        if (!apiKey) throw new Error('No API key available');

        const response = await fetchWithAuth('https://api.vnappmob.com/api/v2/gold/sjc', apiKey);

        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const data = await response.json();

        if (data.results && data.results.length > 0) {
            // Get the latest entry (first item is always latest)
            const latest = data.results[0];

            // SJC uses sell_1l for selling price (1 lượng)
            const price = latest.sell_1l || latest.sell_1c * 10; // Convert 1 chỉ to 1 lượng if needed

            console.log(`✅ SJC Gold from VNAppMob: ${price.toLocaleString()} VND`);

            return {
                price: price,
                buy: latest.buy_1l,
                sell: latest.sell_1l,
                timestamp: new Date().toISOString(),
                source: 'VNAppMob (SJC)'
            };
        }
    } catch (error) {
        console.error('❌ SJC Gold fetch error:', error.message);
    }

    return null;
};

export const fetchGoldDOJI = async () => {
    try {
        const apiKey = await getVNAppMobKey();
        if (!apiKey) throw new Error('No API key available');

        const response = await fetchWithAuth('https://api.vnappmob.com/api/v2/gold/doji', apiKey);

        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const data = await response.json();

        if (data.results && data.results.length > 0) {
            const latest = data.results[0];
            const price = latest.sell_hcm || latest.sell_hn;

            console.log(`✅ DOJI Gold from VNAppMob: ${price?.toLocaleString()} VND`);

            return {
                price: price,
                buy_hcm: latest.buy_hcm,
                sell_hcm: latest.sell_hcm,
                buy_hn: latest.buy_hn,
                sell_hn: latest.sell_hn,
                timestamp: new Date().toISOString(),
                source: 'VNAppMob (DOJI)'
            };
        }
    } catch (error) {
        console.error('❌ DOJI Gold fetch error:', error.message);
    }

    return null;
};

export const fetchGoldPNJ = async () => {
    try {
        const apiKey = await getVNAppMobKey();
        if (!apiKey) throw new Error('No API key available');

        const response = await fetchWithAuth('https://api.vnappmob.com/api/v2/gold/pnj', apiKey);

        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const data = await response.json();

        if (data.results && data.results.length > 0) {
            const latest = data.results[0];
            const price = latest.sell_hcm || latest.sell_hn;

            console.log(`✅ PNJ Gold from VNAppMob: ${price?.toLocaleString()} VND`);

            return {
                price: price,
                buy_hcm: latest.buy_hcm,
                sell_hcm: latest.sell_hcm,
                timestamp: new Date().toISOString(),
                source: 'VNAppMob (PNJ)'
            };
        }
    } catch (error) {
        console.error('❌ PNJ Gold fetch error:', error.message);
    }

    return null;
};

// ========== EXCHANGE RATE API ==========
// VNAppMob also has exchange rate API

export const fetchExchangeRate = async () => {
    try {
        const apiKey = await getVNAppMobKey();
        if (!apiKey) throw new Error('No API key available');

        // Try VNAppMob exchange rate endpoint
        const response = await fetchWithAuth('https://api.vnappmob.com/api/v2/exchange_rate/vcb', apiKey);

        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const data = await response.json();

        if (data.results && data.results.length > 0) {
            // Find USD rate
            const usdRate = data.results.find(r => r.currency_code === 'USD');

            if (usdRate) {
                console.log(`✅ USD/VND from VNAppMob: ${usdRate.sell?.toLocaleString()} VND`);

                return {
                    price: usdRate.sell || usdRate.buy,
                    buy: usdRate.buy,
                    sell: usdRate.sell,
                    timestamp: new Date().toISOString(),
                    source: 'VNAppMob (VCB)'
                };
            }
        }
    } catch (error) {
        console.error('❌ Exchange rate fetch error:', error.message);
    }

    // Fallback to free API
    try {
        const response = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
        const data = await response.json();

        if (data.rates?.VND) {
            console.log(`✅ USD/VND from ExchangeRate-API: ${data.rates.VND.toLocaleString()}`);
            return {
                price: data.rates.VND,
                timestamp: new Date().toISOString(),
                source: 'exchangerate-api.com'
            };
        }
    } catch (error) {
        console.error('❌ Fallback exchange rate failed:', error.message);
    }

    return null;
};

// ========== STOCK INDEX (Yahoo Finance) ==========

export const fetchVnIndex = async () => {
    try {
        const response = await fetch('https://query1.finance.yahoo.com/v8/finance/chart/%5EVNINDEX?interval=1d&range=1d');
        const data = await response.json();

        const result = data?.chart?.result?.[0];
        if (result) {
            const price = result.meta?.regularMarketPrice;
            const prevClose = result.meta?.previousClose;

            if (price) {
                console.log(`✅ VN-Index from Yahoo Finance: ${price.toFixed(2)}`);

                return {
                    price: price,
                    previousClose: prevClose,
                    change: price - prevClose,
                    changePercent: ((price - prevClose) / prevClose),
                    timestamp: new Date().toISOString(),
                    source: 'Yahoo Finance'
                };
            }
        }
    } catch (error) {
        console.error('❌ VN-Index fetch error:', error.message);
    }

    return null;
};

// ========== BITCOIN (CoinGecko) ==========

export const fetchBitcoin = async () => {
    try {
        const response = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd&include_24hr_change=true');
        const data = await response.json();

        if (data.bitcoin) {
            const price = data.bitcoin.usd;
            const change24h = data.bitcoin.usd_24h_change;

            console.log(`✅ Bitcoin from CoinGecko: $${price.toLocaleString()}`);

            return {
                price: price,
                changePercent: change24h / 100,
                timestamp: new Date().toISOString(),
                source: 'CoinGecko'
            };
        }
    } catch (error) {
        console.error('❌ Bitcoin fetch error:', error.message);
    }

    return null;
};

// Export utility for key management
export const refreshApiKey = () => getVNAppMobKey(true);
