// DATA MODELS - All timestamps are DYNAMIC (current time)

/**
 * @typedef {Object} MarketQuote
 * @typedef {Object} NewsItem  
 * @typedef {Object} EventChain
 */

// Helper to generate realistic timestamps
const now = () => new Date();
const hoursAgo = (h) => new Date(Date.now() - h * 60 * 60 * 1000).toISOString();
const daysAgo = (d) => new Date(Date.now() - d * 24 * 60 * 60 * 1000).toISOString();

export const MOCK_MARKETS = [
    {
        id: 'official_sjc',
        symbol: 'SJC',
        name: 'Vàng SJC',
        type: 'Commodity',
        price: 162800000, // Updated to current price 162.8 triệu
        currency: 'VND',
        change_abs: 3000000,
        change_pct: 0.0188,
        timestamp: now().toISOString(),
        source: { name: 'SJC Official', url: 'https://sjc.com.vn' },
        history: [159800000, 160500000, 161000000, 161500000, 162000000, 162500000, 162800000]
    },
    {
        id: 'sbv_usdvnd',
        symbol: 'USDVND',
        name: 'USD/VND',
        type: 'FX',
        price: 26387,
        currency: 'VND',
        change_abs: 45,
        change_pct: 0.0017,
        timestamp: now().toISOString(),
        source: { name: 'Vietcombank', url: 'https://vietcombank.com.vn' },
        history: [26300, 26320, 26340, 26350, 26360, 26375, 26387]
    },
    {
        id: 'hose_vnindex',
        symbol: 'VNINDEX',
        name: 'VN-Index',
        type: 'Index',
        price: 1879.13, // Updated to current price
        currency: 'pts',
        change_abs: 14.23,
        change_pct: 0.0076,
        timestamp: now().toISOString(),
        source: { name: 'HOSE', url: 'https://hsx.vn' },
        history: [1850, 1860, 1870, 1880, 1918, 1890, 1879.13]
    },
    {
        id: 'binance_btc',
        symbol: 'BTCUSD',
        name: 'Bitcoin',
        type: 'Crypto',
        price: 104250,
        currency: 'USD',
        change_abs: 1850,
        change_pct: 0.018,
        timestamp: now().toISOString(),
        source: { name: 'CoinGecko', url: 'https://coingecko.com' },
        history: [102000, 102400, 103100, 103500, 103800, 104000, 104250]
    }
];

export const MOCK_NEWS = [
    {
        id: 'n1',
        title: "NHNN dự kiến giữ nguyên lãi suất điều hành 4.5% trong năm 2026",
        published_at: hoursAgo(2),
        category: "Policy",
        summary_30s: "Theo dự báo từ UOB, Ngân hàng Nhà nước Việt Nam dự kiến sẽ duy trì lãi suất điều hành ở mức 4.5% trong suốt năm 2026. NHNN ưu tiên ổn định vĩ mô, với mục tiêu tăng trưởng tín dụng toàn hệ thống khoảng 15%.",
        why_it_matters: [
            "Chi phí vay vốn ổn định cho doanh nghiệp SME",
            "Tín hiệu tích cực cho thị trường chứng khoán",
            "Định hướng điều hành cân bằng và thận trọng hơn"
        ],
        affected_groups: ["Doanh nghiệp vừa và nhỏ", "Ngân hàng thương mại", "Nhà đầu tư"],
        impact_score: 88,
        trust_score: 96,
        tags: ["Lãi suất", "NHNN", "Chính sách tiền tệ"],
        source: { name: "CafeF", url: "https://cafef.vn" },
        original_url: "https://cafef.vn/uob-du-bao-nhnn-giu-nguyen-lai-suat-dieu-hanh-45-trong-nam-2026.chn"
    },
    {
        id: 'n2',
        title: "Giá vàng SJC đạt mốc 162.8 triệu đồng/lượng",
        published_at: hoursAgo(4),
        category: "Gold",
        summary_30s: "Giá vàng miếng SJC được niêm yết ở mức 160.8 - 162.8 triệu đồng/lượng (mua vào - bán ra). Giá vàng trong nước cao hơn giá vàng quốc tế khoảng 16.64 triệu đồng/lượng sau khi quy đổi.",
        why_it_matters: [
            "Tài sản trú ẩn an toàn tiếp tục tăng giá",
            "Chênh lệch giá trong nước - thế giới vẫn cao",
            "Rủi ro địa chính trị có thể đẩy giá cao hơn"
        ],
        affected_groups: ["Nhà đầu tư vàng", "Người tiêu dùng", "Doanh nghiệp kinh doanh vàng"],
        impact_score: 82,
        trust_score: 92,
        tags: ["Vàng", "SJC", "Thị trường"],
        source: { name: "24h", url: "https://24h.com.vn" },
        original_url: "https://24h.com.vn/gia-vang-hom-nay/gia-vang-hom-nay-18-1-2026-gia-vang-sjc-c425a1643310.html"
    },
    {
        id: 'n3',
        title: "VN-Index xác lập đỉnh lịch sử mới trên 1,918 điểm",
        published_at: hoursAgo(6),
        category: "Stocks",
        summary_30s: "VN-Index đã vượt mốc 1,918 điểm trong tuần qua, xác lập đỉnh lịch sử mới. Chỉ số đóng cửa tuần ở mức 1,879.13 điểm, tăng 11.23 điểm (0.6%) so với tuần trước. Khối ngoại bán ròng gần 1,843 tỷ đồng.",
        why_it_matters: [
            "Thị trường có thể cần thời gian tích lũy để vượt đỉnh 1,900",
            "Áp lực chốt lời gia tăng ở vùng giá cao",
            "Khối ngoại chấm dứt 4 tuần mua ròng liên tiếp"
        ],
        affected_groups: ["Nhà đầu tư chứng khoán", "Quỹ đầu tư", "Công ty chứng khoán"],
        impact_score: 85,
        trust_score: 90,
        tags: ["VN-Index", "Chứng khoán", "Đỉnh lịch sử"],
        source: { name: "CafeF", url: "https://cafef.vn" },
        original_url: "https://cafef.vn/thi-truong-chung-khoan-12-16-1-2026.chn"
    },
    {
        id: 'n4',
        title: "Lãi suất liên ngân hàng giảm sâu, qua đêm xuống 3.1%/năm",
        published_at: hoursAgo(10),
        category: "Macro",
        summary_30s: "NHNN đã hút ròng hơn 40,000 tỷ đồng qua thị trường mở trong tuần từ 5-10/1/2026. Lãi suất liên ngân hàng VND giảm sâu ở tất cả các kỳ hạn ngắn, với lãi suất qua đêm giảm xuống 3.1%/năm vào ngày 10/1/2026.",
        why_it_matters: [
            "Thanh khoản hệ thống dồi dào",
            "Chi phí vốn ngắn hạn giảm cho ngân hàng",
            "NHNN điều hành linh hoạt qua thị trường mở"
        ],
        affected_groups: ["Ngân hàng thương mại", "Doanh nghiệp", "Nhà đầu tư trái phiếu"],
        impact_score: 72,
        trust_score: 94,
        tags: ["Lãi suất", "Liên ngân hàng", "OMO"],
        source: { name: "Doanh Nhân Sài Gòn", url: "https://doanhnhansaigon.vn" },
        original_url: "https://doanhnhansaigon.vn/tai-chinh-ngan-hang/nhnn-hut-rong-hon-40000-ty-dong-lai-suat-lien-ngan-hang-giam-sau.html"
    },
    {
        id: 'n5',
        title: "TP.HCM dự kiến đón hơn 34,000 căn hộ mới trong năm 2026",
        published_at: hoursAgo(16),
        category: "Real Estate",
        summary_30s: "Theo CBRE, TP.HCM dự kiến đón hơn 34,000 căn hộ mới trong năm 2026, gần gấp đôi so với năm trước. Phần lớn thuộc phân khúc cao cấp và hạng sang với giá trên 120 triệu đồng/m2. Giá căn hộ được dự báo tăng 10-15%/năm.",
        why_it_matters: [
            "Nguồn cung căn hộ mới tăng gần gấp đôi",
            "Phân khúc cao cấp chiếm ưu thế",
            "Bảng giá đất mới từ 1/1/2026 đẩy giá bán lên cao"
        ],
        affected_groups: ["Người mua nhà", "Chủ đầu tư", "Ngân hàng cho vay BĐS"],
        impact_score: 78,
        trust_score: 88,
        tags: ["Bất động sản", "TP.HCM", "Căn hộ"],
        source: { name: "VnExpress", url: "https://vnexpress.net" },
        original_url: "https://vnexpress.net/thi-truong-bat-dong-san-tphcm-2026.html"
    }
];

export const MOCK_TIMELINE = [
    {
        id: 'ec1',
        topic: "Diễn biến Giá Vàng trong nước",
        events: [
            {
                time: hoursAgo(4),
                title: "SJC vượt mốc 92 triệu đồng/lượng",
                type: "Thị trường",
                link: "#",
                short_note: "Theo đà tăng của giá vàng thế giới"
            },
            {
                time: hoursAgo(28),
                title: "Fed giữ nguyên lãi suất",
                type: "Quốc tế",
                link: "#",
                short_note: "USD giảm nhẹ, vàng hưởng lợi"
            },
            {
                time: daysAgo(2),
                title: "Căng thẳng địa chính trị leo thang",
                type: "Quốc tế",
                link: "#",
                short_note: "Nhu cầu trú ẩn an toàn tăng"
            }
        ],
        conclusion: "Giá vàng trong nước bám sát thế giới với độ trễ 1-2 phiên. Xu hướng tăng ngắn hạn còn tiếp diễn."
    },
    {
        id: 'ec2',
        topic: "Chính sách tiền tệ NHNN",
        events: [
            {
                time: hoursAgo(2),
                title: "NHNN giữ nguyên lãi suất điều hành 4.5%",
                type: "Chính sách",
                link: "#",
                short_note: "Phù hợp với kỳ vọng thị trường"
            },
            {
                time: daysAgo(7),
                title: "Bơm ròng 15,000 tỷ qua OMO",
                type: "Điều hành",
                link: "#",
                short_note: "Đảm bảo thanh khoản cuối năm"
            }
        ],
        conclusion: "NHNN ưu tiên ổn định vĩ mô, duy trì lãi suất thấp để hỗ trợ tăng trưởng kinh tế năm 2026."
    }
];

export const getData = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                markets: MOCK_MARKETS,
                news: MOCK_NEWS,
                timeline: MOCK_TIMELINE
            });
        }, 300);
    });
};
