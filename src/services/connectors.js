// Improved API Connectors with robust error handling and validation

// Multiple CORS Proxies for fallback
const CORS_PROXIES = [
    'https://api.allorigins.win/get?url=',
    'https://corsproxy.io/?',
];

let currentProxyIndex = 0;

const getProxy = () => CORS_PROXIES[currentProxyIndex % CORS_PROXIES.length];

const fetchWithProxy = async (url, attempt = 0) => {
    try {
        const proxy = getProxy();
        const response = await fetch(proxy + encodeURIComponent(url));

        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        // Different proxies return different formats
        if (proxy.includes('allorigins')) {
            const json = await response.json();
            return json.contents;
        } else {
            return await response.text();
        }
    } catch (error) {
        // Try next proxy on failure
        if (attempt < CORS_PROXIES.length - 1) {
            currentProxyIndex++;
            return fetchWithProxy(url, attempt + 1);
        }
        throw error;
    }
};

// Validation helper
const validatePrice = (price, min = 0, max = Infinity) => {
    const num = parseFloat(price);
    return !isNaN(num) && num > min && num < max ? num : null;
};

// --- MARKET DATA FETCHERS ---

// 1. Gold International (Multiple sources for reliability)
export const fetchGoldIntl = async () => {
    const sources = [
        {
            name: 'metals.live',
            fetch: async () => {
                const response = await fetch('https://api.metals.live/v1/spot/gold');
                const data = await response.json();
                return Array.isArray(data) ? data[0]?.price : data?.price;
            }
        },
        {
            name: 'goldapi.io', // Requires API key - add if available
            fetch: async () => {
                // const response = await fetch('https://www.goldapi.io/api/XAU/USD');
                // return data.price;
                return null; // Placeholder - uncomment when key available
            }
        }
    ];

    for (const source of sources) {
        try {
            const price = await source.fetch();
            const validated = validatePrice(price, 1000, 5000); // Gold ~$1500-3000/oz

            if (validated) {
                console.log(`✅ Gold Intl from ${source.name}: $${validated}`);
                return {
                    price: validated,
                    timestamp: new Date().toISOString(),
                    source: source.name
                };
            }
        } catch (error) {
            console.warn(`❌ Gold Intl ${source.name} failed:`, error.message);
        }
    }

    return null;
};

// 2. Gold SJC (Web scraping with improved parsing)
export const fetchGoldSJC = async () => {
    try {
        const htmlContent = await fetchWithProxy('https://sjc.com.vn/giavang/textContent.php');

        // Improved regex to find SJC HCM sell price
        // Looking for pattern: SJC ... numbers ... numbers
        const lines = htmlContent.split('\n');

        for (const line of lines) {
            if (line.includes('SJC') && line.includes('Hồ Chí Minh')) {
                // Extract all numbers from this line
                const numbers = line.match(/[\d,]+/g);
                if (numbers && numbers.length >= 2) {
                    // Last number is usually sell price
                    const priceStr = numbers[numbers.length - 1].replace(/,/g, '');
                    const price = parseInt(priceStr) * 1000; // Convert to full VND
                    const validated = validatePrice(price, 70000000, 100000000); // SJC Gold 70M-100M VND

                    if (validated) {
                        console.log(`✅ SJC Gold: ${validated.toLocaleString()} VND`);
                        return {
                            price: validated,
                            timestamp: new Date().toISOString(),
                            source: 'sjc.com.vn'
                        };
                    }
                }
            }
        }

        console.warn('⚠️ SJC Gold: Could not parse price from HTML');
        return null;
    } catch (error) {
        console.error('❌ SJC Gold fetch error:', error.message);
        return null;
    }
};

// 3. FX USD/VND (Multiple sources)
export const fetchUsdVnd = async () => {
    const sources = [
        {
            name: 'exchangerate-api.com',
            fetch: async () => {
                const response = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
                const data = await response.json();
                return data.rates?.VND;
            }
        },
        {
            name: 'exchangerate.host',
            fetch: async () => {
                const response = await fetch('https://api.exchangerate.host/latest?base=USD&symbols=VND');
                const data = await response.json();
                return data.rates?.VND;
            }
        }
    ];

    for (const source of sources) {
        try {
            const rate = await source.fetch();
            const validated = validatePrice(rate, 20000, 30000); // USD/VND ~23k-26k

            if (validated) {
                console.log(`✅ USD/VND from ${source.name}: ${validated.toLocaleString()}`);
                return {
                    price: validated,
                    timestamp: new Date().toISOString(),
                    source: source.name
                };
            }
        } catch (error) {
            console.warn(`❌ FX ${source.name} failed:`, error.message);
        }
    }

    return null;
};

// 4. VN-Index (Improved HTML parsing + Yahoo Finance fallback)
export const fetchVnIndex = async () => {
    // Try Yahoo Finance first (more reliable)
    try {
        const response = await fetch('https://query1.finance.yahoo.com/v8/finance/chart/%5EVNINDEX?interval=1d&range=1d');
        const data = await response.json();
        const quote = data?.chart?.result?.[0]?.meta?.regularMarketPrice;

        if (quote) {
            const validated = validatePrice(quote, 500, 2000); // VN-Index 500-2000 pts
            if (validated) {
                console.log(`✅ VN-Index from Yahoo Finance: ${validated.toFixed(2)}`);
                return {
                    price: validated,
                    timestamp: new Date().toISOString(),
                    source: 'Yahoo Finance'
                };
            }
        }
    } catch (error) {
        console.warn('❌ VN-Index Yahoo Finance failed:', error.message);
    }

    // Fallback to vietstock scraping
    try {
        const html = await fetchWithProxy('https://finance.vietstock.vn/');

        // Look for VN-INDEX value in various possible formats
        const patterns = [
            /VN-?INDEX[^\d]+([\d,]+\.?\d*)/i,
            /class="index-value"[^>]*>([\d,]+\.?\d*)/,
            /data-index="VNINDEX"[^>]*value="([\d,]+\.?\d*)"/
        ];

        for (const pattern of patterns) {
            const match = html.match(pattern);
            if (match) {
                const price = parseFloat(match[1].replace(/,/g, ''));
                const validated = validatePrice(price, 500, 2000);

                if (validated) {
                    console.log(`✅ VN-Index from Vietstock: ${validated.toFixed(2)}`);
                    return {
                        price: validated,
                        timestamp: new Date().toISOString(),
                        source: 'vietstock.vn'
                    };
                }
            }
        }
    } catch (error) {
        console.error('❌ VN-Index Vietstock failed:', error.message);
    }

    return null;
};

// --- NEWS RSS PARSERS ---

// Robust RSS Parser with Proxy Rotation
const parseRSS = async (url) => {
    // List of proxies to try in order
    const proxyGenerators = [
        (u) => `https://api.allorigins.win/raw?url=${encodeURIComponent(u)}`,
        (u) => `https://corsproxy.io/?${encodeURIComponent(u)}`,
        (u) => `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(u)}`
    ];

    for (const generateProxy of proxyGenerators) {
        try {
            const proxyUrl = generateProxy(url);
            console.log(`Trying proxy: ${proxyUrl}`);

            const response = await fetch(proxyUrl);
            if (!response.ok) throw new Error(`HTTP ${response.status}`);

            const xmlStr = await response.text();

            // Basic XML validation
            if (!xmlStr || !xmlStr.includes('rss') && !xmlStr.includes('feed')) {
                throw new Error('Invalid XML response');
            }

            const parser = new DOMParser();
            const xmlDoc = parser.parseFromString(xmlStr, "text/xml");

            // Check for parsing errors
            if (xmlDoc.querySelector('parsererror')) {
                throw new Error('XML parsing failed');
            }

            const items = Array.from(xmlDoc.querySelectorAll("item")).slice(0, 10);

            if (items.length === 0) continue; // Try next proxy if no items found

            return items.map(item => {
                const title = item.querySelector("title")?.textContent || "";
                const link = item.querySelector("link")?.textContent || "";
                const pubDate = item.querySelector("pubDate")?.textContent || "";

                // Robust description extraction (handle CDATA, content:encoded, etc.)
                const descriptionNode = item.querySelector("description");
                const description = descriptionNode?.textContent || "";

                const cleanDesc = description
                    .replace(/<[^>]*>/g, '')
                    .replace(/&nbsp;/g, ' ')
                    .replace(/\s+/g, ' ')
                    .trim();

                return {
                    title: title.trim(),
                    link: link.trim(),
                    pubDate: pubDate,
                    description: cleanDesc.slice(0, 300)
                };
            }).filter(i => i.title && i.link);

        } catch (error) {
            console.warn(`⚠️ RSS Fetch failed with proxy for ${url}:`, error.message);
            // Continue to next proxy
        }
    }

    console.error(`❌ All proxies failed for ${url}`);
    return [];
};

export const fetchOfficialNews = async () => {
    const SOURCES = [
        {
            name: 'VnExpress Kinh Doanh',
            url: 'https://vnexpress.net/rss/kinh-doanh.rss',
            type: 'Press',
            trust: 85,
            category: 'Business'
        },
        {
            name: 'VnExpress Thời Sự',
            url: 'https://vnexpress.net/rss/thoi-su.rss',
            type: 'Press',
            trust: 85,
            category: 'Policy'
        },
        {
            name: 'VnEconomy',
            url: 'https://vneconomy.vn/rss/trang-chu.rss',
            type: 'Press',
            trust: 80,
            category: 'Economy'
        },
        {
            name: 'Báo Chính Phủ',
            url: 'https://baochinhphu.vn/rss/kinh-te.rss',
            type: 'Official',
            trust: 90,
            category: 'Policy'
        },
        {
            name: 'VnExpress Thế Giới',
            url: 'https://vnexpress.net/rss/the-gioi.rss',
            type: 'Press',
            trust: 85,
            category: 'Global Risk'
        },
        {
            name: 'Tuổi Trẻ Thế Giới',
            url: 'https://tuoitre.vn/rss/the-gioi.rss',
            type: 'Press',
            trust: 85,
            category: 'Global Risk'
        },
        // --- International Sources ---
        {
            name: 'BBC World News',
            url: 'http://feeds.bbci.co.uk/news/world/rss.xml',
            type: 'International',
            trust: 95,
            category: 'Global Risk'
        },
        {
            name: 'CNN Top Stories',
            url: 'http://rss.cnn.com/rss/cnn_topstories.rss',
            type: 'International',
            trust: 90,
            category: 'Global Risk'
        },
        {
            name: 'NYT World',
            url: 'https://feeds.nytimes.com/nyt/rss/World',
            type: 'International',
            trust: 92,
            category: 'Global Risk'
        },
        {
            name: 'Al Jazeera',
            url: 'https://www.aljazeera.com/xml/rss/all.xml',
            type: 'International',
            trust: 88,
            category: 'Global Risk'
        },
        {
            name: 'Global Voices',
            url: 'https://globalvoices.org/feeds/',
            type: 'Independent',
            trust: 85,
            category: 'Global Risk'
        },
        {
            name: 'WTO News',
            url: 'https://www.wto.org/library/rss/latest_news_e.xml',
            type: 'Official',
            trust: 95,
            category: 'Economy'
        }
    ];

    console.log('📰 Fetching news from', SOURCES.length, 'sources...');

    const results = await Promise.allSettled(
        SOURCES.map(async (source) => {
            const items = await parseRSS(source.url);
            console.log(`  ${items.length > 0 ? '✅' : '⚠️'} ${source.name}: ${items.length} articles`);

            return items.map(item => ({
                original_url: item.link,
                title: item.title,
                published_at: item.pubDate ? new Date(item.pubDate).toISOString() : new Date().toISOString(),
                summary_30s: item.description || 'Nhấn để đọc toàn văn.',
                category: source.category,
                source: { name: source.name, url: source.url.replace('/rss', '') },
                trust_score: source.trust,
                impact_score: 50,
                why_it_matters: ['Nhấn để đọc chi tiết.'],
                affected_groups: ['Doanh nghiệp', 'Nhà đầu tư'],
                tags: [source.category]
            }));
        })
    );

    const allNews = results
        .filter(r => r.status === 'fulfilled')
        .flatMap(r => r.value)
        .sort((a, b) => new Date(b.published_at) - new Date(a.published_at)); // Sort by newest first

    console.log(`📊 Total news fetched: ${allNews.length}`);
    return allNews;
};
