const $=s=>document.querySelector(s);
function setModalIcon(icon){const el=$('#modalIcon');if(el)el.textContent=icon||'✦'}
const speeds=[0.5,0.75,1,1.25,1.5,2,2.5,3,4,5,6];
const DEFAULT_SERVER_URL='https://k12-speed-controller.vercel.app';
const DEFAULT={speed:2,mute:true,autoNext:true,theme:'system',lang:'vi',activeTab:'video',motion:true,plan:'free',licenseKey:'',licenseExpires:0,licenseServer:DEFAULT_SERVER_URL,clientToken:'',lastRewardRequestId:'',lastScanCount:0,authToken:'',userId:'',username:'',displayName:'',role:'user',balance:0,email:'',emailVerified:false,rememberLogin:true,notificationReadIds:[],usageStarted:0};
let settings={...DEFAULT},videoState={duration:0,currentTime:0,paused:true,volume:0,muted:true,title:'No video detected'};
let serverOfflineUntil=0;
function markServerOffline(){serverOfflineUntil=Date.now()+30000}
function serverMayBeOnline(){return Date.now()>=serverOfflineUntil}

const T={
vi:{video:'VIDEO',study:'HỌC TẬP',premiumTab:'PRO & QUÀ',giftTab:'GIFT',rankTab:'XẾP HẠNG',heroTitle:'Học nhanh.',hero:'Điều khiển tốc độ, tua, phát và chuyển bài ngay trên trang học.',player:'TRÌNH PHÁT VIDEO',speed:'TỐC ĐỘ VIDEO',mute:'Luôn tắt tiếng',muteSub:'Tự động giữ video ở chế độ im lặng',next:'Tự chuyển bài',nextSub:'Tự động sang bài tiếp theo khi video kết thúc',recommended:'KHUYẾN CÁO',maxSpeed:'TỐI ĐA 6×',premiumSpeed:'PREMIUM',locked:'KHÓA',customSpeed:'TỐC ĐỘ TÙY CHỈNH',customSpeedDesc:'Chỉ dành cho Premium • 0.50× đến 6.00×',applySpeed:'ÁP DỤNG',customSpeedHint:'Nhập tốc độ bạn muốn',premiumBadge:'✦ PREM',noVideo:'Chưa phát hiện video',k12Verified:'K12ONLINE ĐÃ XÁC THỰC',k12OnlyStatus:'CHỈ DÙNG K12ONLINE',freePlan:'GÓI MIỄN PHÍ',premiumPlan:'GÓI PREMIUM',coreFeatures:'Tính năng cơ bản',active:'ĐANG HOẠT ĐỘNG',serverChecking:'ĐANG KIỂM TRA…',serverOnline:'MÁY CHỦ TRỰC TUYẾN',serverEmpty:'TRỐNG',liveEngine:'● HỆ THỐNG TRỰC TIẾP',ready:'SẴN SÀNG',scanTitle:'Quét bài làm',scanStrong:'gọn • chuẩn • đủ.',scanDesc:'Đọc nội dung đã được trang render và nhận diện Trắc nghiệm A–E, Đúng/Sai và Ghép nối.',visible:'BỘ QUÉT NỘI DUNG HIỂN THỊ',visibleSub:'Chỉ đọc nội dung đang hiển thị, không truy cập đáp án ẩn.',scan:'QUÉT TOÀN BỘ',open:'MỞ BẢNG',copy:'SAO CHÉP TẤT CẢ',questions:'câu',tip:'Mẹo:',tipText:'Để trang render nội dung bình thường rồi quét lại.',premiumTitle:'Mở khóa',creatorIntro:'ĐƯỢC TẠO BỞI',speedBoost:'⚡ TĂNG TỐC',proFeatures:'✦ TÍNH NĂNG PRO',premiumEngine:'PREMIUM ENGINE',online:'TRỰC TUYẾN',readyUpgrade:'Sẵn sàng nâng cấp',limitedPro:'GIỚI HẠN • K12 PRO',premiumExperience:'TRẢI NGHIỆM PREMIUM',premiumExperienceDesc:'Mở khóa giao diện Pro, tốc độ điều khiển và khu vực phần thưởng trong một trung tâm duy nhất.',pricing:'BẢNG GIÁ',liveReward:'🎁 QUÀ TRỰC TIẾP',activationCenter:'TRUNG TÂM KÍCH HOẠT',premiumDesc:'Mở khóa 5×–6× và các tính năng Pro trong tương lai.',paidDesc:'Thanh toán được xác nhận bởi admin, sau đó bạn nhận License Key.',buy:'YÊU CẦU GÓI PREMIUM',rewardTitle:'PREMIUM MIỄN PHÍ — 7 NGÀY',rewardDesc:'Hoàn thành nhiệm vụ hợp lệ, gửi bằng chứng và chờ admin duyệt.',reward:'XEM NHIỆM VỤ',activate:'KÍCH HOẠT',giftTitle:'Quà tặng',giftDesc:'Tham gia các chương trình quà tặng miễn phí do Admin công bố. Không yêu cầu mật khẩu hay OTP.',giveawayOpen:'GIVEAWAY ĐANG MỞ',tasksButton:'NHIỆM VỤ PREMIUM',adminPortal:'MỞ CỔNG ADMIN',loading:'Đang tải…',settingsTitle:'CÀI ĐẶT & TRỢ GIÚP',settingsDesc:'Các lựa chọn được lưu tự động trên thiết bị này. Chế độ Tự động (Chrome) sẽ đồng bộ sáng/tối theo giao diện trình duyệt hoặc hệ điều hành.',motion:'Hiệu ứng chuyển động',theme:'Giao diện',language:'Ngôn ngữ',server:'Máy chủ',save:'LƯU',reset:'KHÔI PHỤC',helpTitle:'HƯỚNG DẪN SỬ DỤNG',aboutTitle:'GIỚI THIỆU',balanceLabelText:'SỐ DƯ',balance:'Số dư tài khoản',reloadBalance:'TẢI LẠI SỐ DƯ',guide:'1. VIDEO: chọn tốc độ, phát/tạm dừng, tua và âm lượng. 2. PREMIUM: chọn gói và gửi yêu cầu thanh toán. 3. PRO & QUÀ: Premium, Giveaway, nhiệm vụ, nạp số dư và Redeem Code. 4. XẾP HẠNG: xem bảng xếp hạng công khai. 5. Cài đặt: đổi ngôn ngữ, giao diện, chuyển động và server.',about:'K12 Speed Controller • Created by SonnyGaming • Không AI • Không API key • Không bypass quyền truy cập. Phiên bản showcase v1.0.0.',mutePlayerMute:'Tắt tiếng',mutePlayerSound:'Có tiếng',checkingSite:'ĐANG KIỂM TRA TRANG…',proSystem:'K12 PRO SYSTEM',rewardGiveaway:'QUÀ TẶNG • GIVEAWAY',giveawayReady:'SẴN SÀNG',serverLabel:'MÁY CHỦ',newBadge:'MỚI',communityLive:'CỘNG ĐỒNG • TRỰC TUYẾN',communityTitle:'Cộng đồng',communityBrand:'K12.',communityDesc:'Chat công khai với mọi User. Hãy tôn trọng nhau và không chia sẻ mật khẩu, OTP hay thông tin riêng tư.',communityRoom:'💬 PHÒNG CHAT CỘNG ĐỒNG',publicChat:'🌐 Công khai cho mọi người',noSecrets:'🛡️ Không chia sẻ mật khẩu / OTP',chatSend:'GỬI',chatPlaceholder:'Viết tin nhắn công khai…',chatHint:'Enter để gửi • Shift+Enter xuống dòng',chatNotice:'Không có tin nhắn riêng tư. Bạn có thể báo cáo tin nhắn không phù hợp.',communityEmpty:'Chưa có tin nhắn',communityEmptyHint:'Hãy là người đầu tiên mở cuộc trò chuyện!',communityOffline:'Máy chủ chưa phản hồi',communityOfflineHint:'Kiểm tra máy chủ rồi bấm ↻ để thử lại.',createdBy:'Được tạo bởi SonnyGaming',topupTitle:'💰 NẠP & NHẬN THƯỞNG',rewardCode:'🎟 NHẬP CODE',topupButton:'💳 NẠP SỐ DƯ',topupNote:'Không áp dụng Coupon cho nạp số dư. Code có thể tặng Free Key hoặc cộng số dư.',serverDefaultHint:'Máy chủ Production: k12-speed-controller.vercel.app • Đang kiểm tra kết nối…',initializing:'ĐANG KHỞI TẠO HỆ THỐNG',edit:'SỬA',serverTitle:'CẤU HÌNH SERVER',serverDesc:'Đã cấu hình sẵn server Production Vercel. Chỉ thay đổi nếu bạn chuyển sang server khác.',serverUrl:'SERVER URL',cancel:'HỦY',saveServer:'LƯU SERVER',noServer:'Server chưa phản hồi.',joined:'Đã gửi yêu cầu tham gia Giveaway.',noGiveaway:'Hiện chưa có Giveaway đang mở.',serverOff:'MÁY CHỦ NGOẠI TUYẾN',capture:'CHỤP MÀN HÌNH',captureHint:'Ảnh K12Online hiện tại sẽ được gửi cho Admin để kiểm duyệt.',captureMissing:'Hãy chụp màn hình trước khi gửi.',proof:'Mô tả bằng chứng',evidence:'Link bằng chứng (nếu có)',send:'GỬI YÊU CẦU DUYỆT',sent:'Đã gửi yêu cầu. Chờ Admin kiểm tra.',pending:'ĐANG CHỜ DUYỆT',approved:'ĐÃ DUYỆT',rejected:'BỊ TỪ CHỐI',k12Only:'Tính năng này chỉ dùng trên K12Online.',login:'ĐĂNG NHẬP',register:'ĐĂNG KÝ',username:'Tên đăng nhập',password:'Mật khẩu',registerHint:'Mật khẩu tối thiểu 9 ký tự, gồm chữ, số và ký tự đặc biệt.',loginOnlyHint:'Đăng nhập bằng tên đăng nhập và mật khẩu.',displayName:'Tên hiển thị',saved:'Đã lưu',edit:'SỬA',popular:'PHỔ BIẾN',bestValue:'GIÁ TỐT',oneMonth:'1 THÁNG',lifetime:'VĨNH VIỄN',premium30:'Premium 30 ngày • License Key',premiumForever:'Premium không giới hạn thời gian • License Key',purchase:'MUA PREMIUM',activeStatus:'● ĐANG HOẠT ĐỘNG',freeUser:'● NGƯỜI DÙNG MIỄN PHÍ',on:'BẬT',off:'TẮT',brandSub:'ĐIỀU KHIỂN • HỌC TẬP • TỐC ĐỘ • v1.0.0',rankTitle:'Bảng xếp hạng',rankStrong:'người dùng.',rankKicker:'🏆 K12 • XẾP HẠNG CỘNG ĐỒNG',rankTitleHero:'Bảng xếp hạng',rankStrongHero:'Cộng đồng tinh hoa.',rankDesc:'Vinh danh những người dùng có thời gian sử dụng cao nhất. Chỉ hiển thị thông tin công khai.',rankLiveChip:'⚡ XẾP HẠNG TRỰC TIẾP',rankPrivacyChip:'🛡️ AN TOÀN RIÊNG TƯ',rankTopChip:'✦ TOP 20',rankUsers:'NGƯỜI DÙNG',rankTopUsage:'THỜI GIAN CAO NHẤT',rankSlots:'VỊ TRÍ',rankEngine:'RANKING ENGINE',rankOnline:'ONLINE',rankPodiumTitle:'🏅 TOP 3 NỔI BẬT',rankPodiumSub:'Những tài khoản đang dẫn đầu',rankLeaderboard:'LEADERBOARD',rankTopUsers:'TOP USERS',rankUpdated:'Thời gian sử dụng được cập nhật định kỳ.',rankTop20:'TOP 20',rankPrivacyNote:'🔒 Không hiển thị mật khẩu, email hoặc dữ liệu riêng tư.',fastControl:'⚡ ĐIỀU KHIỂN NHANH',futureFeature:'✦ TÍNH NĂNG TƯƠNG LAI',safeMode:'🛡️ CHẾ ĐỘ AN TOÀN',giveawayChip:'✦ GIVEAWAY',licenseFeature:'✓ License Key',freeFeature:'✓ FREE vẫn dùng bình thường',proFeature:'✓ Tính năng Pro',freeUnlocked:'✓ FREE không bị khóa',noAI:'✓ Không AI',noBypass:'✓ Không vượt quyền',licenseKeyLabel:'MÃ LICENSE',serverDefault:'Máy chủ Production: k12-speed-controller.vercel.app',gift:'QUÀ TẶNG',ranking:'BẢNG XẾP HẠNG',settings:'CÀI ĐẶT',about:'GIỚI THIỆU'},
en:{video:'VIDEO',study:'STUDY',premiumTab:'PRO & REWARDS',giftTab:'GIFT',rankTab:'RANKING',heroTitle:'Learn faster.',hero:'Control speed, seek, playback and lesson navigation directly on the learning page.',player:'VIDEO PLAYER',speed:'VIDEO SPEED',mute:'Always Mute',muteSub:'Keep the video muted automatically',next:'Auto Next',nextSub:'Move to the next lesson when the video ends',recommended:'RECOMMENDED',maxSpeed:'MAX 6×',premiumSpeed:'PREMIUM',locked:'LOCKED',customSpeed:'CUSTOM SPEED',customSpeedDesc:'Premium only • 0.50× to 6.00×',applySpeed:'APPLY',customSpeedHint:'Enter your speed',premiumBadge:'✦ PREM',noVideo:'No video detected',k12Verified:'K12ONLINE VERIFIED',k12OnlyStatus:'K12ONLINE ONLY',freePlan:'FREE PLAN',premiumPlan:'PREMIUM PLAN',coreFeatures:'Core features',active:'ACTIVE',serverChecking:'CHECKING…',serverOnline:'SERVER ONLINE',serverEmpty:'EMPTY',liveEngine:'● LIVE ENGINE',ready:'READY',scanTitle:'Scan the page',scanStrong:'clean • precise • complete.',scanDesc:'Read rendered content and detect A–E multiple choice, True/False and matching questions.',visible:'VISIBLE CONTENT SCANNER',visibleSub:'Reads rendered page content only; never hidden answers.',scan:'SCAN ALL',open:'OPEN PANEL',copy:'COPY ALL',questions:'questions',tip:'Tip:',tipText:'Let the page finish rendering before scanning.',premiumTitle:'Unlock',creatorIntro:'CREATED BY',speedBoost:'⚡ SPEED BOOST',proFeatures:'✦ PRO FEATURES',premiumEngine:'PREMIUM ENGINE',online:'ONLINE',readyUpgrade:'Ready for upgrade',limitedPro:'LIMITED • K12 PRO',premiumExperience:'PREMIUM EXPERIENCE',premiumExperienceDesc:'Unlock the Pro interface, speed controls and rewards area in one place.',pricing:'PRICING',liveReward:'🎁 LIVE REWARD',activationCenter:'ACTIVATION CENTER',premiumDesc:'Unlock 5×–6× and future Pro features.',paidDesc:'Payment is confirmed by the admin, then you receive a License Key.',buy:'REQUEST PREMIUM PLAN',rewardTitle:'FREE PREMIUM — 7 DAYS',rewardDesc:'Complete a valid task, submit evidence and wait for admin review.',reward:'VIEW TASKS',activate:'ACTIVATE',giftTitle:'Rewards',giftDesc:'Join free giveaways published by the Admin. Never submit passwords or OTP codes.',giveawayOpen:'OPEN GIVEAWAYS',tasksButton:'PREMIUM TASKS',adminPortal:'OPEN ADMIN PORTAL',loading:'Loading…',settingsTitle:'SETTINGS & HELP',settingsDesc:'Your choices are saved automatically on this device. Auto (Chrome) follows the browser or operating system light/dark appearance.',motion:'Motion effects',theme:'Theme',language:'Language',server:'Server',save:'SAVE',reset:'RESET',helpTitle:'HOW TO USE',aboutTitle:'ABOUT',balanceLabelText:'BALANCE',balance:'Account balance',reloadBalance:'RELOAD BALANCE',guide:'1. VIDEO: choose speed, play/pause, seek and volume. 2. PREMIUM: choose a plan and submit a payment request. 3. PRO & REWARDS: Premium, Giveaways, tasks, balance top-up and Redeem Codes. 4. RANKING: view the public leaderboard. 5. Settings: change language, theme, motion and server.',about:'K12 Speed Controller • Created by SonnyGaming • No AI • No API key • No access-control bypass. Official Release v1.0.0.',mutePlayerMute:'Mute',mutePlayerSound:'Sound on',checkingSite:'CHECKING PAGE…',proSystem:'K12 PRO SYSTEM',rewardGiveaway:'REWARDS • GIVEAWAY',giveawayReady:'READY',serverLabel:'SERVER',newBadge:'NEW',communityLive:'COMMUNITY • LIVE',communityTitle:'Community',communityBrand:'K12.',communityDesc:'A public chat for everyone. Be respectful and never share passwords, OTP codes, or private information.',communityRoom:'💬 COMMUNITY CHAT',publicChat:'🌐 Public chat for everyone',noSecrets:'🛡️ Never share passwords / OTP codes',chatSend:'SEND',chatPlaceholder:'Write a public message…',chatHint:'Enter to send • Shift+Enter for a new line',chatNotice:'No private messaging. Report inappropriate messages if needed.',communityEmpty:'No messages yet',communityEmptyHint:'Be the first to start the conversation!',communityOffline:'Server is not responding',communityOfflineHint:'Check the server, then press ↻ to try again.',createdBy:'Created by SonnyGaming',topupTitle:'💰 BALANCE & REWARDS',rewardCode:'🎟 REDEEM CODE',topupButton:'💳 TOP UP BALANCE',topupNote:'Coupons do not apply to balance top-ups. Codes may grant a Free Key or add balance.',serverDefaultHint:'Production server: k12-speed-controller.vercel.app • Checking connection…',initializing:'INITIALIZING SYSTEM',edit:'EDIT',serverTitle:'SERVER SETTINGS',serverDesc:'The Production Vercel server is preconfigured. Change it only if you move to another server.',serverUrl:'SERVER URL',cancel:'CANCEL',saveServer:'SAVE SERVER',noServer:'Server is not responding.',joined:'Giveaway entry submitted.',noGiveaway:'No active giveaway right now.',serverOff:'SERVER OFFLINE',capture:'CAPTURE SCREEN',captureHint:'The current K12Online screenshot will be sent to the Admin for review.',captureMissing:'Capture a screenshot first.',proof:'Proof description',evidence:'Evidence link (optional)',send:'SEND FOR REVIEW',sent:'Request sent. Waiting for Admin review.',pending:'PENDING',approved:'APPROVED',rejected:'REJECTED',k12Only:'This feature is only available on K12Online.',login:'LOGIN',register:'REGISTER',username:'Username',password:'Password',registerHint:'At least 9 characters with letters, numbers and a special character.',loginOnlyHint:'Sign in with username and password.',displayName:'Display name',saved:'Saved',edit:'EDIT',popular:'POPULAR',bestValue:'BEST VALUE',oneMonth:'1 MONTH',lifetime:'LIFETIME',premium30:'Premium 30 days • License Key',premiumForever:'Unlimited Premium • License Key',purchase:'BUY PREMIUM',activeStatus:'● ACTIVE',freeUser:'● FREE USER',on:'ON',off:'OFF',brandSub:'CONTROL • STUDY • FLOW • v1.0.0',rankTitle:'User leaderboard',rankStrong:'community.',rankKicker:'🏆 K12 • COMMUNITY RANKING',rankTitleHero:'Leaderboard',rankStrongHero:'Elite Community.',rankDesc:'Celebrating users with the highest usage time. Only public information is shown.',rankLiveChip:'⚡ LIVE RANK',rankPrivacyChip:'🛡️ PRIVACY SAFE',rankTopChip:'✦ TOP 20',rankUsers:'USERS',rankTopUsage:'TOP USAGE',rankSlots:'SLOTS',rankEngine:'RANKING ENGINE',rankOnline:'ONLINE',rankPodiumTitle:'🏅 TOP 3 LEADERS',rankPodiumSub:'The users currently leading the board',rankLeaderboard:'LEADERBOARD',rankTopUsers:'TOP USERS',rankUpdated:'Usage time is updated periodically.',rankTop20:'TOP 20',rankPrivacyNote:'🔒 Passwords, emails and private data are never displayed.',fastControl:'⚡ FAST CONTROL',futureFeature:'✦ FUTURE FEATURE',safeMode:'🛡️ SAFE MODE',giveawayChip:'✦ GIVEAWAY',licenseFeature:'✓ License Key',freeFeature:'✓ FREE still works normally',proFeature:'✓ Pro features',freeUnlocked:'✓ FREE stays unlocked',noAI:'✓ No AI',noBypass:'✓ No bypass',licenseKeyLabel:'LICENSE KEY',serverDefault:'Production server: k12-speed-controller.vercel.app',gift:'GIFT',ranking:'RANKING',settings:'SETTINGS',about:'ABOUT'}};
const t=k=>(T[settings.lang]||T.vi)[k]||k;
const STATIC_LANG={
  'PREMIUM':'PREMIUM','PRICING':'GIÁ','SPEED':'TỐC ĐỘ','AUDIO':'ÂM THANH','AUTO NEXT':'TỰ ĐỘNG TIẾP','MUTE':'TẮT TIẾNG','READY':'SẴN SÀNG','ONLINE':'TRỰC TUYẾN','CORE SYSTEM':'HỆ THỐNG LÕI','VIDEO ENGINE':'BỘ MÁY VIDEO','ENGINE ONLINE':'BỘ MÁY ĐANG HOẠT ĐỘNG','FAST':'NHANH','PRO':'PRO','REWARD':'PHẦN THƯỞNG','REWARDS':'PHẦN THƯỞNG','LIMITED • K12 PRO':'GIỚI HẠN • K12 PRO','PREMIUM EXPERIENCE':'TRẢI NGHIỆM PREMIUM','Ready for upgrade':'Sẵn sàng nâng cấp','ACTIVATION CENTER':'TRUNG TÂM KÍCH HOẠT','SPEED BOOST':'TĂNG TỐC','PRO FEATURES':'TÍNH NĂNG PRO','SAFE MODE':'CHẾ ĐỘ AN TOÀN','SMART VIDEO':'VIDEO THÔNG MINH','FUTURE PRO':'PRO TƯƠNG LAI','5×–6× CONTROL':'ĐIỀU KHIỂN 5×–6×','FREE VẪN HOẠT ĐỘNG':'FREE VẪN HOẠT ĐỘNG','FREE vẫn dùng bình thường':'FREE vẫn hoạt động bình thường','No AI':'Không AI','✓ Không AI':'✓ Không AI','✓ Không bypass':'✓ Không vượt quyền','LICENSE KEY':'MÃ LICENSE','LICENSE KEY':'MÃ LICENSE','LEADERBOARD':'BẢNG XẾP HẠNG','TOP USERS':'TOP NGƯỜI DÙNG','TOP 20':'TOP 20','RANKING ENGINE':'BỘ MÁY XẾP HẠNG','RANKING':'XẾP HẠNG','COMMUNITY':'CỘNG ĐỒNG','COMMUNITY • LIVE':'CỘNG ĐỒNG • TRỰC TUYẾN','GIVEAWAY':'QUÀ TẶNG','LIVE REWARD':'QUÀ TẶNG TRỰC TIẾP','CONTROL • STUDY • FLOW':'ĐIỀU KHIỂN • HỌC TẬP • TRẢI NGHIỆM','UP.':'LÊN.','SPEED UP.':'TĂNG TỐC.','SMART FLOW':'LUỒNG THÔNG MINH','INSTANT CONTROL':'ĐIỀU KHIỂN TỨC THỜI','K12 PRO SYSTEM':'HỆ THỐNG K12 PRO','PREMIUM ENGINE':'BỘ MÁY PREMIUM','PRICING':'BẢNG GIÁ','POPULAR':'PHỔ BIẾN','BEST VALUE':'GIÁ TỐT','1 MONTH':'1 THÁNG','LIFETIME':'VĨNH VIỄN','PREMIUM 30 DAYS • LICENSE KEY':'PREMIUM 30 NGÀY • MÃ LICENSE','MỞ KHÓA':'UNLOCK','Mở khóa':'Unlock','Quà tặng':'Rewards','Cộng đồng':'Community','Bảng xếp hạng':'Leaderboard','Tính năng cơ bản':'Core features','SẴN SÀNG':'READY','ĐANG HOẠT ĐỘNG':'ACTIVE','MÁY CHỦ':'SERVER','NGƯỜI DÙNG':'USERS','VỊ TRÍ':'RANK','THỜI GIAN CAO NHẤT':'TOP USAGE','Tính năng nâng cao':'Advanced features','Điều khiển tốc độ':'Speed control','Quà & nhiệm vụ':'Rewards & tasks','✓ Tốc độ Pro':'✓ Pro speed','✓ Mở rộng tính năng':'✓ Expanded features','✓ License Key':'✓ License Key','✓ Tất cả tính năng Pro':'✓ All Pro features','✓ Không hết hạn':'✓ Never expires','GÓI MIỄN PHÍ':'FREE PLAN','● FREE USER':'● FREE USER','SỐ DƯ':'BALANCE','GỬI':'SEND','KÍCH HOẠT':'ACTIVATE','TỐC ĐỘ VIDEO':'VIDEO SPEED','TRÌNH PHÁT VIDEO':'VIDEO PLAYER','TỐI ĐA 6×':'MAX 6×','KHUYẾN CÁO':'RECOMMENDED','MÃ LICENSE':'LICENSE KEY','NHIỆM VỤ PREMIUM':'PREMIUM TASKS','XEM NHIỆM VỤ':'VIEW TASKS','MỞ CỔNG ADMIN':'OPEN ADMIN PORTAL','ĐANG KIỂM TRA TRANG…':'CHECKING PAGE…','● HỆ THỐNG TRỰC TIẾP':'● LIVE ENGINE','⚡ ĐIỀU KHIỂN NHANH':'⚡ FAST CONTROL','✦ TÍNH NĂNG TƯƠNG LAI':'✦ FUTURE FEATURE','🛡️ CHẾ ĐỘ AN TOÀN':'🛡️ SAFE MODE','✦ GIVEAWAY':'✦ GIVEAWAY','● ĐANG HOẠT ĐỘNG':'● ACTIVE','YÊU CẦU GÓI PREMIUM':'REQUEST PREMIUM PLAN','CHỌN GÓI VĨNH VIỄN':'CHOOSE LIFETIME PLAN','PREMIUM MIỄN PHÍ — 7 NGÀY':'FREE PREMIUM — 7 DAYS','💰 NẠP & NHẬN THƯỞNG':'💰 BALANCE & REWARDS','🎟 NHẬP CODE':'🎟 REDEEM CODE','💳 NẠP SỐ DƯ':'💳 TOP UP BALANCE','ĐANG KHỞI TẠO HỆ THỐNG':'INITIALIZING SYSTEM','Đang tải…':'Loading…','SỬA':'EDIT','HỦY':'CANCEL','LƯU':'SAVE','KHÔI PHỤC':'RESET','Thiết lập':'Settings','Tắt tiếng':'Mute','Có tiếng':'Sound on','GÓI PREMIUM':'PREMIUM PLAN','CẤP ĐỘ MỚI.':'NEW LEVEL.','cấp độ mới.':'new level.','Chạy mượt.':'Run smoothly.','Học nhanh.':'Learn faster.','Cộng đồng tinh hoa.':'Elite community.','ĐƯỢC TẠO BỞI SONNYGAMING':'CREATED BY SONNYGAMING','Được tạo bởi SonnyGaming':'Created by SonnyGaming','XẾP HẠNG':'RANKING','QUÀ TẶNG • GIVEAWAY':'REWARDS • GIVEAWAY','GIVEAWAY ĐANG MỞ':'GIVEAWAYS OPEN','✓ FREE không bị khóa':'✓ FREE stays unlocked','🛡️ AN TOÀN RIÊNG TƯ':'🛡️ PRIVACY SAFE','⚡ XẾP HẠNG TRỰC TIẾP':'⚡ LIVE RANK','🏆 K12 • XẾP HẠNG CỘNG ĐỒNG':'🏆 K12 • COMMUNITY RANKING','TOP USERS':'TOP USERS','RANKING ENGINE':'RANKING ENGINE','ONLINE':'ONLINE','ACTIVATION CENTER':'ACTIVATION CENTER'
};
const STATIC_EN={
  'PREMIUM':'PREMIUM','PRICING':'PRICING','SPEED':'SPEED','AUDIO':'AUDIO','AUTO NEXT':'AUTO NEXT','MUTE':'MUTE','READY':'READY','ONLINE':'ONLINE','CORE SYSTEM':'CORE SYSTEM','VIDEO ENGINE':'VIDEO ENGINE','ENGINE ONLINE':'ENGINE ONLINE','FAST':'FAST','PRO':'PRO','REWARD':'REWARD','REWARDS':'REWARDS','LIMITED • K12 PRO':'LIMITED • K12 PRO','PREMIUM EXPERIENCE':'PREMIUM EXPERIENCE','Ready for upgrade':'Ready for upgrade','ACTIVATION CENTER':'ACTIVATION CENTER','SPEED BOOST':'SPEED BOOST','PRO FEATURES':'PRO FEATURES','SAFE MODE':'SAFE MODE','SMART VIDEO':'SMART VIDEO','FUTURE PRO':'FUTURE PRO','5×–6× CONTROL':'5×–6× CONTROL','FREE VẪN HOẠT ĐỘNG':'FREE STILL WORKS','FREE vẫn dùng bình thường':'FREE still works normally','Không AI':'No AI','✓ Không AI':'✓ No AI','✓ Không vượt quyền':'✓ No bypass','✓ Không bypass':'✓ No bypass','MÃ LICENSE':'LICENSE KEY','LICENSE KEY':'LICENSE KEY','LEADERBOARD':'LEADERBOARD','TOP USERS':'TOP USERS','RANKING ENGINE':'RANKING ENGINE','RANKING':'RANKING','COMMUNITY':'COMMUNITY','CỘNG ĐỒNG':'COMMUNITY','COMMUNITY • LIVE':'COMMUNITY • LIVE','CỘNG ĐỒNG • TRỰC TUYẾN':'COMMUNITY • LIVE','GIVEAWAY':'GIVEAWAY','LIVE REWARD':'LIVE REWARD','QUÀ TẶNG • GIVEAWAY':'REWARDS • GIVEAWAY','CONTROL • STUDY • FLOW':'CONTROL • STUDY • FLOW','ĐIỀU KHIỂN • HỌC TẬP • TỐC ĐỘ • v1.0.0':'CONTROL • STUDY • SPEED • v1.0.0','SMART FLOW':'SMART FLOW','INSTANT CONTROL':'INSTANT CONTROL','K12 PRO SYSTEM':'K12 PRO SYSTEM','PREMIUM ENGINE':'PREMIUM ENGINE','BẢNG GIÁ':'PRICING','PHỔ BIẾN':'POPULAR','GIÁ TỐT':'BEST VALUE','1 THÁNG':'1 MONTH','VĨNH VIỄN':'LIFETIME','MỞ KHÓA':'UNLOCK','Mở khóa':'Unlock','Quà tặng':'Rewards','Cộng đồng':'Community','Bảng xếp hạng':'Leaderboard','Tính năng cơ bản':'Core features','SẴN SÀNG':'READY','ĐANG HOẠT ĐỘNG':'ACTIVE','MÁY CHỦ':'SERVER','NGƯỜI DÙNG':'USERS','VỊ TRÍ':'RANK','THỜI GIAN CAO NHẤT':'TOP USAGE','Tính năng nâng cao':'Advanced features','Điều khiển tốc độ':'Speed control','Quà & nhiệm vụ':'Rewards & tasks','GÓI MIỄN PHÍ':'FREE PLAN','SỐ DƯ':'BALANCE','GỬI':'SEND','KÍCH HOẠT':'ACTIVATE','TỐC ĐỘ VIDEO':'VIDEO SPEED','TRÌNH PHÁT VIDEO':'VIDEO PLAYER','TỐI ĐA 6×':'MAX 6×','KHUYẾN CÁO':'RECOMMENDED','NHIỆM VỤ PREMIUM':'PREMIUM TASKS','XEM NHIỆM VỤ':'VIEW TASKS','MỞ CỔNG ADMIN':'OPEN ADMIN PORTAL','ĐANG KIỂM TRA TRANG…':'CHECKING PAGE…','● HỆ THỐNG TRỰC TIẾP':'● LIVE ENGINE','⚡ ĐIỀU KHIỂN NHANH':'⚡ FAST CONTROL','✦ TÍNH NĂNG TƯƠNG LAI':'✦ FUTURE FEATURE','🛡️ CHẾ ĐỘ AN TOÀN':'🛡️ SAFE MODE','✦ GIVEAWAY':'✦ GIVEAWAY','● ĐANG HOẠT ĐỘNG':'● ACTIVE','YÊU CẦU GÓI PREMIUM':'REQUEST PREMIUM PLAN','CHỌN GÓI VĨNH VIỄN':'CHOOSE LIFETIME PLAN','PREMIUM MIỄN PHÍ — 7 NGÀY':'FREE PREMIUM — 7 DAYS','💰 NẠP & NHẬN THƯỞNG':'💰 BALANCE & REWARDS','🎟 NHẬP CODE':'🎟 REDEEM CODE','💳 NẠP SỐ DƯ':'💳 TOP UP BALANCE','ĐANG KHỞI TẠO HỆ THỐNG':'INITIALIZING SYSTEM','Đang tải…':'Loading…','SỬA':'EDIT','HỦY':'CANCEL','LƯU':'SAVE','KHÔI PHỤC':'RESET','Thiết lập':'Settings','Tắt tiếng':'Mute','Có tiếng':'Sound on','GÓI PREMIUM':'PREMIUM PLAN','cấp độ mới.':'new level.','Chạy mượt.':'Run smoothly.','Học nhanh.':'Learn faster.','Cộng đồng tinh hoa.':'Elite community.','Được tạo bởi SonnyGaming':'Created by SonnyGaming','XẾP HẠNG':'RANKING','GIVEAWAY ĐANG MỞ':'GIVEAWAYS OPEN','✓ FREE không bị khóa':'✓ FREE stays unlocked','🛡️ AN TOÀN RIÊNG TƯ':'🛡️ PRIVACY SAFE','⚡ XẾP HẠNG TRỰC TIẾP':'⚡ LIVE RANK','🏆 K12 • XẾP HẠNG CỘNG ĐỒNG':'🏆 K12 • COMMUNITY RANKING'
};
function applyStaticLang(){
  const dict=settings.lang==='en'?STATIC_EN:STATIC_LANG;
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  const nodes=[]; while(walker.nextNode()) nodes.push(walker.currentNode);
  for(const node of nodes){
    const raw=node.nodeValue||''; const key=raw.replace(/\\s+/g,' ').trim();
    if(!key || !dict[key]) continue;
    const lead=raw.match(/^\\s*/)?.[0]||'', tail=raw.match(/\\s*$/)?.[0]||'';
    node.nodeValue=lead+dict[key]+tail;
  }
}

const passwordStrong=p=>/^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z\d]).{9,}$/.test(String(p||''));

const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let toastTimer=0, notificationPopupTimer=0, notificationInitialized=false, notificationSeen=new Set(), remoteSyncBusy=false, remoteSnapshotInitialized=false, notificationSeenLoaded=false;
async function getClientToken(){
  if(settings.clientToken) return String(settings.clientToken).slice(0,120);
  const token='k12-'+(crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+'-'+Math.random().toString(36).slice(2));
  settings.clientToken=token;
  await save();
  return token;
}
function toast(message){
  let el=$('#toast');
  if(!el){
    el=document.createElement('div');
    el.id='toast';
    el.className='toast';
    document.body.appendChild(el);
  }
  clearTimeout(toastTimer);
  el.hidden=false;
  el.style.display='block';
  el.textContent=String(message??'');
  el.classList.remove('show');
  el.style.setProperty('--toast-life','5s');
  void el.offsetWidth;
  el.classList.add('show');
  const startedAt=performance.now();
  const close=()=>{
    clearTimeout(toastTimer);
    el.classList.remove('show');
    el.hidden=true;
    el.style.display='none';
    el.style.removeProperty('--toast-life');
  };
  toastTimer=setTimeout(close,5000);
  // Hard-close at the same deadline as the progress bar. This also
  // prevents a CSS transition/animation mismatch from leaving the toast visible.
  requestAnimationFrame(()=>{
    const remaining=Math.max(0,5000-(performance.now()-startedAt));
    clearTimeout(toastTimer);
    toastTimer=setTimeout(close,remaining);
  });
}
function showNotificationPopup(n){
  if(!n)return;
  let el=$('#notificationPopup');
  if(!el){
    el=document.createElement('div');
    el.id='notificationPopup';
    el.className='notificationPopup';
    document.body.appendChild(el);
  }
  const en=settings.lang==='en';
  const title=String(n.title|| (en?'New notification':'Thông báo mới')).trim();
  const message=String(n.message||'').trim();
  const icon=`<svg class="notificationPopupBell" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  clearTimeout(notificationPopupTimer);
  el.hidden=false;
  el.style.display='flex';
  el.innerHTML=`<div class="notificationPopupIcon">${icon}</div><div class="notificationPopupBody"><span class="notificationPopupLabel">${en?'NEW NOTIFICATION':'THÔNG BÁO MỚI'}</span><b>${esc(title)}</b><p>${esc(message)}</p></div><button type="button" class="notificationPopupClose" aria-label="${en?'Close':'Đóng'}"><span>×</span></button><div class="notificationPopupLife"></div>`;
  el.classList.remove('show');
  void el.offsetWidth;
  el.classList.add('show');
  const close=(ev)=>{
    if(ev){ev.preventDefault();ev.stopPropagation();}
    clearTimeout(notificationPopupTimer);
    el.classList.remove('show');
    el.hidden=true;
    el.style.display='none';
  };
  const closeBtn=el.querySelector('.notificationPopupClose');
  if(closeBtn) closeBtn.addEventListener('click',close,{once:true});
  notificationPopupTimer=setTimeout(close,5000);
}

async function save(){await chrome.storage.local.set(settings)}
async function serverFetch(path, options={}){
  const base=String(settings.licenseServer||'').trim().replace(/\/$/,'');
  if(!base) throw new Error(settings.lang==='en'?'Set your Vercel Server URL in Settings → Server first.':'Hãy nhập Server URL Vercel trong Cài đặt → Máy chủ trước.');
  const url=path.startsWith('http://')||path.startsWith('https://')?path:base+path;
  const opts={...options,headers:{'Content-Type':'application/json',...(options.headers||{})}};
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),12000);
  try{
    return await fetch(url,{...opts,signal:controller.signal,cache:'no-store'});
  }catch(e){
    const msg=e?.name==='AbortError'
      ? (settings.lang==='en'?'Server request timed out. Please try again.':'Máy chủ phản hồi quá lâu. Hãy thử lại.')
      : (settings.lang==='en'?'License server is offline. Check your Vercel Server URL.':'Máy chủ Premium đang ngoại tuyến. Kiểm tra Server URL Vercel.');
    throw new Error(msg);
  }finally{clearTimeout(timer)}
}
const colorScheme=window.matchMedia?.('(prefers-color-scheme: dark)');
function resolvedTheme(){return settings.theme==='system'?(colorScheme?.matches?'dark':'light'):settings.theme}
function theme(){const mode=resolvedTheme();document.body.classList.toggle('light',mode==='light');document.body.classList.toggle('noMotion',!settings.motion);$('#theme').textContent=mode==='dark'?'☼':'☾';document.body.dataset.theme=mode}
colorScheme?.addEventListener?.('change',()=>{if(settings.theme==='system')theme()});
function applyLang(){document.documentElement.lang=settings.lang;document.querySelectorAll('[data-i]').forEach(e=>{e.textContent=t(e.dataset.i)});document.querySelectorAll('[data-i-placeholder]').forEach(e=>{e.placeholder=t(e.dataset.iPlaceholder)});$('#lang').textContent=settings.lang.toUpperCase();const premium=settings.plan==='premium';$('#planLabel').textContent=premium?t('premiumPlan'):t('freePlan');$('#licenseLabel').textContent=premium?(settings.licenseExpires?new Date(settings.licenseExpires).toLocaleDateString():t('active')):t('coreFeatures');const site=$('#siteStatus');if(site&&!document.body.classList.contains('notK12'))site.innerHTML='<span>●</span><b>'+esc(t('k12Verified'))+'</b>';const vid=$('#videoTitle');if(vid&&(!videoState.found||videoState.found===false))vid.textContent=t('noVideo');const max=$('.speedHint em');if(max)max.textContent=t('maxSpeed');const mute=$('#mute');if(mute){const b=mute.querySelector('b'),sm=mute.querySelector('small');if(b)b.textContent=t('mute');if(sm)sm.textContent=t('muteSub')}const nxt=$('#autoNext');if(nxt){const b=nxt.querySelector('b'),sm=nxt.querySelector('small');if(b)b.textContent=t('next');if(sm)sm.textContent=t('nextSub')}applyStaticLang()}
function roleMeta(role){return ({admin:{icon:'♛',cls:'roleAdmin'},vip:{icon:'✦',cls:'roleVip'},creator:{icon:'◆',cls:'roleCreator'},moderator:{icon:'◆',cls:'roleMod'},verified:{icon:'✓',cls:'roleVerified'},supporter:{icon:'❤',cls:'roleSupporter'},tester:{icon:'⚙',cls:'roleTester'},user:{icon:'●',cls:'roleUser'}}[String(role||'user').toLowerCase()]||{icon:'●',cls:'roleUser'})}
function updateAccount(){applyLang();const n=$('#accountName'),r=$('#accountRole');const guest=!settings.authToken;const meta=roleMeta(guest?'user':settings.role);if(n){n.textContent=guest?'KHÁCH':(settings.displayName||settings.username||'USER');n.className='accountName '+meta.cls+(guest?' guestAccount':'')}if(r){r.textContent=guest?t('freeUser'):`${meta.icon} ${String(settings.role||'user').toUpperCase()}`;r.className='accountRole '+meta.cls+(guest?' guestAccount':'')}const premium=!guest&&String(settings.plan)==='premium';const pl=$('#planLabel'),ll=$('#licenseLabel');if(pl)pl.textContent=premium?t('premiumPlan'):t('freePlan');if(ll)ll.textContent=premium?(settings.licenseExpires?new Date(settings.licenseExpires).toLocaleDateString():t('active')):t('coreFeatures');const bal=$('#balanceLabel');if(bal)bal.textContent=new Intl.NumberFormat('vi-VN').format(guest?0:Math.max(0,Number(settings.balance)||0))+'đ'}
async function syncProfile(notifyChanges=false){
  if(!settings.authToken)return false;
  try{
    const r=await serverFetch('/api/auth/profile?token='+encodeURIComponent(settings.authToken));
    const d=await r.json().catch(()=>({}));
    if(!r.ok||!d.user)throw 0;
    const u=d.user;
    const oldPlan=settings.plan, oldBalance=Number(settings.balance)||0, oldRole=settings.role||'user', oldExpires=Number(settings.licenseExpires)||0;
    const nextPlan=u.premiumActive?'premium':(settings.plan==='premium'&&settings.licenseKey?'premium':'free');
    const nextBalance=Math.max(0,Number(u.balance)||0);
    const nextRole=u.role||'user';
    const nextExpires=u.premiumExpiresAt?new Date(u.premiumExpiresAt).getTime():0;
    settings.username=u.username||settings.username;settings.displayName=u.displayName||settings.displayName;settings.role=nextRole;settings.balance=nextBalance;settings.email=u.email||settings.email||'';settings.emailVerified=!!u.emailVerified;
    if(u.premiumActive){settings.plan='premium';settings.licenseExpires=nextExpires}else if(settings.plan==='premium'&&settings.licenseKey){/* keep locally activated license until validation */}else{settings.plan='free';settings.licenseExpires=0}
    await save();updateAccount();renderSpeeds();
    if(notifyChanges && remoteSnapshotInitialized){
      if(oldPlan!=='premium' && nextPlan==='premium') showNotificationPopup({title:'🎁 Premium đã được tặng!',message:nextExpires?`Bạn vừa được cấp Premium đến ${new Date(nextExpires).toLocaleString('vi-VN')}.`:'Admin vừa cấp Premium cho tài khoản của bạn.'});
      else if(oldPlan==='premium' && nextPlan!=='premium') showNotificationPopup({title:'Premium đã thay đổi',message:'Trạng thái Premium của tài khoản vừa được cập nhật.'});
      else if(nextBalance!==oldBalance) showNotificationPopup({title:nextBalance>oldBalance?'💰 Số dư được cộng':'Số dư đã thay đổi',message:`Số dư hiện tại: ${nextBalance.toLocaleString('vi-VN')}đ.`});
      else if(nextRole!==oldRole) showNotificationPopup({title:'✨ Quyền tài khoản đã thay đổi',message:`Role hiện tại: ${nextRole}.`});
      else if(nextExpires!==oldExpires && nextPlan==='premium') showNotificationPopup({title:'🎁 Premium được cập nhật',message:`Thời hạn Premium mới: ${new Date(nextExpires).toLocaleString('vi-VN')}.`});
    }
    remoteSnapshotInitialized=true;
    return true;
  }catch{return false}
}
async function pollRemoteChanges(){
  if(remoteSyncBusy)return;
  remoteSyncBusy=true;
  try{if(settings.authToken)await syncProfile(true);await loadNotifications({allowPopup:true});}finally{remoteSyncBusy=false}
}
let engineAnimationHandles=[];
function startVideoEngineAnimations(){
  engineAnimationHandles.forEach(a=>{try{a.cancel()}catch{}}); engineAnimationHandles=[];
  const bar=document.querySelector('#videoCommandBar');
  if(!bar||typeof Element==='undefined'||!Element.prototype.animate)return;
  const bars=[...bar.querySelectorAll('.vcWave i')];
  bars.forEach((el,i)=>{
    const a=el.animate([{height:'7px',transform:'scaleY(.65)',opacity:.45},{height:(18+(i%5)*4)+'px',transform:'scaleY(1)',opacity:.95},{height:(30-(i%4)*4)+'px',transform:'scaleY(1)',opacity:1},{height:'10px',transform:'scaleY(.75)',opacity:.55},{height:'7px',transform:'scaleY(.65)',opacity:.45}],{duration:900+(i%5)*90,iterations:Infinity,easing:'ease-in-out',delay:-i*95});
    engineAnimationHandles.push(a);
  });
  const scanner=bar.querySelector('.vcWave');
  if(scanner){
    const a=scanner.animate([{ '--engine-x':'-12%' },{ '--engine-x':'112%' }],{duration:2400,iterations:Infinity,easing:'linear'});
    engineAnimationHandles.push(a);
  }
  const dot=bar.querySelector('.vcLive i');
  if(dot){const a=dot.animate([{transform:'scale(.72)',opacity:.6},{transform:'scale(1.3)',opacity:1},{transform:'scale(.72)',opacity:.6}],{duration:1500,iterations:Infinity,easing:'ease-in-out'});engineAnimationHandles.push(a)}
}
let reactorAnimationHandles=[];
function startVideoReactorAnimations(){
  reactorAnimationHandles.forEach(a=>{try{a.cancel()}catch{}});
  reactorAnimationHandles=[];
  const reactor=document.querySelector('#video .reactor');
  if(!reactor||typeof Element==='undefined'||!Element.prototype.animate)return;

  const rings=[...reactor.querySelectorAll('.ring')];
  rings.forEach((el,i)=>{
    const durations=[18000,27000,36000];
    const tilt=[62,68,74][i]||68;
    const a=el.animate([
      {transform:`rotateX(${tilt}deg) rotateZ(0deg)`},
      {transform:`rotateX(${tilt}deg) rotateZ(360deg)`}
    ],{duration:durations[i]||24000,iterations:Infinity,easing:'linear',direction:i===1?'reverse':'normal'});
    reactorAnimationHandles.push(a);
  });

  const orbit=(el,radius,duration,direction=1)=>{
    if(!el)return;
    el.style.left='50%';
    el.style.top='50%';
    el.style.bottom='auto';
    el.style.right='auto';
    el.style.margin='-4px 0 0 -4px';
    const a=el.animate([
      {transform:`rotate(0deg) translateX(${radius}px)`},
      {transform:`rotate(${direction*360}deg) translateX(${radius}px)`}
    ],{duration,iterations:Infinity,easing:'linear'});
    reactorAnimationHandles.push(a);
  };
  orbit(reactor.querySelector('.d1'),54,24000,1);
  orbit(reactor.querySelector('.d2'),45,30000,-1);
  orbit(reactor.querySelector('.d3'),35,19000,1);

  const core=reactor.querySelector('.core');
  if(core){
    const a=core.animate([
      {transform:'translateZ(30px) scale(.96)',filter:'brightness(.98) saturate(1)'},
      {transform:'translateZ(30px) scale(1.04)',filter:'brightness(1.08) saturate(1.08)'},
      {transform:'translateZ(30px) scale(.96)',filter:'brightness(.98) saturate(1)'}
    ],{duration:3600,iterations:Infinity,easing:'ease-in-out'});
    reactorAnimationHandles.push(a);
  }
}


function syncVideoEngineAnimationSpeed(){
  const playing=document.querySelector('#videoCommandBar')?.classList.contains('isPlaying');
  engineAnimationHandles.forEach(a=>{try{a.playbackRate=playing?1.45:.82}catch{}});
}
function syncVideoDashboard(){
  const speed=Number(settings.speed)||2;
  const mute=!!settings.mute;
  const next=!!settings.autoNext;
  const speedMetric=$('#videoSpeedMetric');
  const muteMetric=$('#videoMuteMetric');
  const nextMetric=$('#videoNextMetric');
  const engine=$('#videoEngineState');
  const dot=$('#videoEngineDot');
  if(speedMetric)speedMetric.textContent=speed+'×';
  if(muteMetric){muteMetric.textContent=mute?'MUTE':'SOUND';muteMetric.classList.toggle('isOn',!mute);muteMetric.classList.toggle('isOff',mute);}
  if(nextMetric){nextMetric.textContent=next?'ON':'OFF';nextMetric.classList.toggle('isOn',next);nextMetric.classList.toggle('isOff',!next);}
  if(engine){const online=!document.body.classList.contains('notK12');engine.textContent=online?'ONLINE':'STANDBY';}
  if(dot)dot.classList.toggle('offline',document.body.classList.contains('notK12'));
  const core=$('#coreSpeed');if(core)core.textContent=speed+'×';
}
function renderSpeeds(){const box=$('#speeds');if(!box)return;box.innerHTML='';speeds.forEach(s=>{const b=document.createElement('button');b.className='speed'+(s===settings.speed?' active':'')+(s>=5?' pro':'');b.innerHTML='<span class=\"speedValue\">'+s+'×</span>'+(s>=5?'<em class=\"premBadge\">✦ PREM</em>':'');b.title=s>=5?(settings.lang==='en'?'Premium speed':'Tốc độ Premium'):'';b.onclick=async()=>{if(s>=5&&settings.plan!=='premium')return openPremium();settings.speed=s;await save();renderSpeeds();syncVideoDashboard();await videoCmd('SET_SPEED',s);};box.appendChild(b)});syncVideoDashboard();const input=$('#customSpeedInput');const val=$('#customSpeedValue');if(input){input.value=String(Number(settings.speed||2).toFixed(2));if(val)val.textContent=Number(settings.speed||2).toFixed(2)+'×';}}
function bindCustomSpeed(){const input=$('#customSpeedInput'),range=$('#customSpeedRange'),val=$('#customSpeedValue'),apply=$('#customSpeedApply'),card=$('#customSpeedCard');if(!input||!apply)return;const update=()=>{const n=Math.min(6,Math.max(.5,Number(input.value)||2));input.value=n.toFixed(2);if(range)range.value=String(n);if(val)val.textContent=n.toFixed(2)+'×';};input.addEventListener('input',update);if(range)range.addEventListener('input',()=>{input.value=Number(range.value).toFixed(2);update();});apply.onclick=async()=>{if(settings.plan!=='premium')return openPremium();const n=Math.min(6,Math.max(.5,Number(input.value)||2));settings.speed=Number(n.toFixed(2));await save();renderSpeeds();syncVideoDashboard();await videoCmd('SET_SPEED',settings.speed);toast(settings.lang==='en'?'✓ Custom speed applied.':'✓ Đã áp dụng tốc độ tùy chỉnh.');};card?.addEventListener('click',e=>{if(settings.plan!=='premium'&&e.target.closest('input,button')){e.preventDefault();openPremium();}});update();}

function toggles(){for(const id of ['mute','autoNext']){$('#'+id).classList.toggle('active',!!settings[id]);$('#'+id+' i').textContent=settings[id]?t('on'):t('off')}syncVideoDashboard()}
function bindToggles(){
  const mute=$('#mute'),next=$('#autoNext');
  if(mute){mute.disabled=false;mute.style.pointerEvents='auto';mute.addEventListener('click',async e=>{e.preventDefault();e.stopPropagation();settings.mute=!settings.mute;toggles();await save();await videoCmd('SET_MUTE',settings.mute);pollState()},{capture:true});}
  if(next){next.disabled=false;next.style.pointerEvents='auto';next.addEventListener('click',async e=>{e.preventDefault();e.stopPropagation();settings.autoNext=!settings.autoNext;toggles();await save();await send({type:'SET_AUTO_NEXT',value:settings.autoNext})},{capture:true});}
}
async function getTab(){try{const r=await chrome.runtime.sendMessage({type:'GET_TARGET_TAB'});if(r?.tab)return r.tab}catch{}return null}
async function getActiveTabInfo(){const tab=await getTab();let allowed=false;try{const u=new URL(tab?.url||'');allowed=u.protocol==='https:'&&(/^k12online\.vn$/i.test(u.hostname)||/\.k12online\.vn$/i.test(u.hostname))}catch{}return{tab,allowed}}
async function send(msg){try{return await chrome.runtime.sendMessage({type:'TARGET_MESSAGE',message:msg})}catch{return null}}
async function videoCmd(type,value){if(document.body.classList.contains('notK12'))return null;try{const r=await chrome.runtime.sendMessage({type:'VIDEO_COMMAND',command:{type,value}});if(r){videoState=r;renderVideoState()}return r}catch{return null}}
function fmtTime(sec){sec=Math.max(0,Number(sec)||0);const m=Math.floor(sec/60),s=Math.floor(sec%60);return String(m).padStart(2,'0')+':'+String(s).padStart(2,'0')}
function renderVideoState(){const d=Number(videoState.duration)||0,c=Number(videoState.currentTime)||0;const bar=$('#videoCommandBar');if(bar){bar.classList.toggle('isPlaying',!videoState.paused&&videoState.found!==false);bar.classList.toggle('isPaused',!!videoState.paused||videoState.found===false);syncVideoEngineAnimationSpeed()}const seek=$('#seek');if(seek){const pct=d?Math.max(0,Math.min(100,Math.round(c/d*100))):0;seek.value=d?String(Math.round(c/d*1000)):0;seek.style.setProperty('--seek-progress',pct+'%')}const vol=$('#volume');if(vol){vol.value=String(Math.round(Math.max(0,Math.min(1,Number(videoState.volume)||0))*100))}const title=$('#videoTitle');if(title)title.textContent=videoState.found===false?t('noVideo'):(videoState.title||(settings.lang==='en'?'Video detected':'Đã phát hiện video'));const time=$('#timeText');if(time)time.textContent=fmtTime(c)+' / '+fmtTime(d);const st=$('#status');if(st)st.textContent=videoState.found===false?(settings.lang==='en'?'NO VIDEO':'KHÔNG CÓ VIDEO'):videoState.paused?(settings.lang==='en'?'PAUSED':'TẠM DỪNG'):(settings.lang==='en'?'PLAYING':'ĐANG PHÁT');const play=$('#play');if(play)play.textContent=videoState.paused?'▶':'❚❚';const mute=$('#mutePlayer');if(mute)mute.innerHTML=(videoState.muted?'🔇':'🔊')+' <span>'+(videoState.muted?t('mutePlayerMute'):t('mutePlayerSound'))+'</span>'}
async function pollState(){const r=await videoCmd('GET_VIDEO_STATE');if(!r){videoState={duration:0,currentTime:0,paused:true,volume:0,muted:true,title:'No video detected',found:false};renderVideoState()}}
async function updateK12Visibility(){
 const {allowed}=await getActiveTabInfo();
 $('#siteStatus').innerHTML=allowed
   ? '<span>●</span><b>'+esc(t('k12Verified'))+'</b>'
   : '<span style="color:#ef4444">●</span><b>'+esc(t('k12OnlyStatus'))+'</b>';
 document.body.classList.toggle('notK12',!allowed);
 syncVideoDashboard();
 const videoTab=document.querySelector('.tab[data-tab="video"]');
 if(videoTab){
   videoTab.disabled=!allowed;
   videoTab.setAttribute('aria-disabled',String(!allowed));
   videoTab.title=allowed?'VIDEO':'Mở một trang K12Online để dùng Trình phát video';
 }
 document.querySelectorAll('.quickStrip').forEach(el=>el.disabled=!allowed);
 if(!allowed && settings.activeTab==='video'){
   const fallback=['premium','leaderboard','community'].find(id=>document.getElementById(id));
   if(fallback) activateTab(fallback,true);
 }
 return allowed
}

async function loadNotifications({allowPopup=true}={}){
  try{
    const clientToken=await getClientToken();
    const qs=new URLSearchParams({clientToken});
    if(settings.authToken) qs.set('authToken',settings.authToken);
    const r=await serverFetch('/api/notifications?'+qs.toString());
    if(!r.ok) throw new Error('HTTP '+r.status);
    const list=await r.json();
    const items=Array.isArray(list)?list:[];
    const readIds=new Set(Array.isArray(settings.notificationReadIds)?settings.notificationReadIds.map(String):[]);
    const idOf=n=>String(n.id||`${n.type||'notification'}:${n.createdAt||''}:${n.title||''}`);
    const unread=items.filter(n=>!readIds.has(idOf(n)));
    const badge=$('#notifBadge');
    if(badge){
      const count=unread.length;
      badge.textContent=count>99?'99+':String(count);
      badge.classList.toggle('hasUnread',count>0);
      badge.style.display=count>0?'grid':'none';
      badge.setAttribute('aria-label',count>0?`${count} thông báo chưa đọc`:'Không có thông báo chưa đọc');
    }

    // Persist seen notification IDs so closing/reopening the extension popup
    // does not erase the real-time baseline. A notification created by Admin
    // after the user has already opened the extension will therefore still
    // trigger the floating popup on the next 5-second sync.
    if(!notificationSeenLoaded){
      const stored=await chrome.storage.local.get({k12NotificationSeenIds:[]});
      const ids=Array.isArray(stored.k12NotificationSeenIds)?stored.k12NotificationSeenIds.map(String):[];
      ids.forEach(id=>notificationSeen.add(id));
      notificationSeenLoaded=true;
    }

    if(!notificationInitialized){
      // On the very first ever sync, suppress only notifications that were
      // already seen on this device. New server notifications remain eligible.
      const fresh=items.filter(n=>!notificationSeen.has(idOf(n)));
      if(fresh.length){
        fresh.forEach(n=>notificationSeen.add(idOf(n)));
        await chrome.storage.local.set({k12NotificationSeenIds:[...notificationSeen].slice(-200)});
        if(allowPopup) showNotificationPopup(fresh.sort((a,b)=>new Date(b.createdAt||0)-new Date(a.createdAt||0))[0]);
      }
      notificationInitialized=true;
    }else if(allowPopup){
      const fresh=items
        .filter(n=>!notificationSeen.has(idOf(n)))
        .sort((a,b)=>new Date(b.createdAt||0)-new Date(a.createdAt||0));
      if(fresh.length){
        fresh.forEach(n=>notificationSeen.add(idOf(n)));
        await chrome.storage.local.set({k12NotificationSeenIds:[...notificationSeen].slice(-200)});
        showNotificationPopup(fresh[0]);
      }
    }
    return items;
  }catch(e){
    return [];
  }
}
async function openNotifications(items){
  const list=Array.isArray(items)?items:await loadNotifications();
  const ids=list.map(n=>String(n.id||`${n.type||'notification'}:${n.createdAt||''}:${n.title||''}`));
  const current=Array.isArray(settings.notificationReadIds)?settings.notificationReadIds.map(String):[];
  settings.notificationReadIds=Array.from(new Set([...current,...ids])).slice(-300);
  await save();
  const badge=$('#notifBadge');
  if(badge){badge.textContent='0';badge.style.display='none';}
  const en=settings.lang==='en';
  $('#modalTitle').textContent=en?'NOTIFICATIONS':'THÔNG BÁO';
  setModalIcon('🔔');
  $('#modalBody').innerHTML=`
    <div class="notificationList" style="max-height:420px;overflow:auto;display:grid;gap:8px;padding-right:4px">
      ${list.length?list.map(n=>`<div class="aboutBox">
        <div style="display:flex;justify-content:space-between;gap:8px"><b>${esc(n.title||'Notification')}</b><small>${n.createdAt?new Date(n.createdAt).toLocaleString('vi-VN'):''}</small></div>
        <p style="margin:6px 0 0">${esc(n.message||'')}</p>
        ${n.licenseKey?`<code style="display:block;margin-top:7px;word-break:break-all">${esc(n.licenseKey)}</code>`:''}
      </div>`).join(''):`<div class="aboutBox">${en?'No notifications yet.':'Chưa có thông báo.'}</div>`}
    </div>
    <div class="pageScrollHint" style="position:static;margin-top:8px">${en?'Scroll to see older notifications':'Lướt xuống để xem thông báo cũ'}</div>`;
  $('#modal').classList.add('open');
  if($('#notifBadge')) $('#notifBadge').textContent='0';
}
function animateTap(el){
  if(!el)return;
  el.classList.remove('tapPulse');
  void el.offsetWidth;
  el.classList.add('tapPulse');
  setTimeout(()=>el.classList.remove('tapPulse'),260);
}
async function loadGift(){
  const listEl=$('#giveawayList');
  if(!listEl)return [];
  listEl.innerHTML=`<div class="emptyGift">${esc(t('loading'))}</div>`;
  try{
    const r=await serverFetch('/api/giveaways');
    if(!r.ok) throw new Error('HTTP '+r.status);
    const items=await r.json();
    const active=(Array.isArray(items)?items:[]).filter(x=>x.active!==false);
    const status=$('#giveawayStatus');
    if(status) status.textContent=active.length?(settings.lang==='en'?'OPEN':'ĐANG MỞ'):(settings.lang==='en'?'EMPTY':'TRỐNG');
    if(!active.length){
      listEl.innerHTML=`<div class="emptyGift">${esc(t('noGiveaway'))}</div>`;
      return [];
    }
    listEl.innerHTML=active.map(g=>`<div class="giveawayItem aboutBox">
      <div style="display:flex;justify-content:space-between;gap:10px"><b>${esc(g.title||'Giveaway')}</b><span>🎁 ${Number(g.rewardDays||0)}d</span></div>
      <p>${esc(g.description||'')}</p>
      <small>${Number(g.entries||0)} ${settings.lang==='en'?'participants':'người tham gia'}</small>
      <button class="saveBtn giveawayJoin" data-giveaway="${esc(g.id)}" style="width:100%;margin-top:8px">${settings.lang==='en'?'JOIN GIVEAWAY':'THAM GIA GIVEAWAY'}</button>
    </div>`).join('');
    listEl.querySelectorAll('.giveawayJoin').forEach(btn=>btn.onclick=()=>joinGiveaway(btn.dataset.giveaway));
    const dot=$('#serverDot'), state=$('#serverState');
    if(dot)dot.style.background='#22c55e';
    if(state)state.textContent=settings.lang==='en'?'SERVER ONLINE':'SERVER ONLINE';
    return active;
  }catch(e){
    if($('#giveawayStatus'))$('#giveawayStatus').textContent='OFFLINE';
    listEl.innerHTML=`<div class="emptyGift">${esc(settings.lang==='en'?'Server unavailable.':'Máy chủ chưa phản hồi.')}</div>`;
    return [];
  }
}
async function joinGiveaway(id){
  try{
    const clientToken=await getClientToken();
    const body={clientToken,authToken:settings.authToken||'',displayName:settings.displayName||settings.username||'K12 User'};
    try{
      const tabs=await chrome.tabs.query({active:true,currentWindow:true});
      if(tabs[0]?.url) body.sourceUrl=tabs[0].url;
    }catch{}
    const r=await serverFetch('/api/giveaways/'+encodeURIComponent(id)+'/join',{method:'POST',body:JSON.stringify(body)});
    const d=await r.json().catch(()=>({}));
    if(!r.ok)throw new Error(d.message||d.error||'Không thể tham gia Giveaway.');
    toast(d.message||t('joined'));
    await loadGift();
    await loadNotifications();
  }catch(e){toast(e.message||'Không thể tham gia Giveaway.')}
}
function rankRoleLabel(role){
  const r=String(role||'user').toLowerCase();
  if(settings.lang==='en') return r==='admin'?'Admin':r==='mod'||r==='moderator'?'Moderator':r==='premium'||r==='vip'?'Premium':'User';
  return r==='admin'?'Quản trị viên':r==='mod'||r==='moderator'?'Điều hành viên':r==='premium'||r==='vip'?'Premium':'Người dùng';
}
function rankTimeLabel(mins){
  const m=Math.max(0,Number(mins)||0),h=Math.floor(m/60),mm=m%60;
  return settings.lang==='en'?`${h}h ${mm}m`:`${h} giờ ${mm} phút`;
}
function rankShortTime(mins){
  const m=Math.max(0,Number(mins)||0),h=Math.floor(m/60),mm=m%60;
  return settings.lang==='en'?(mm?`${h}h ${mm}m`:`${h}h`):(mm?`${h}g ${mm}p`:`${h}g`);
}
async function loadLeaderboard(){
 const el=$('#leaderboardList');
 if(!el)return [];
 try{
  const r=await serverFetch('/api/leaderboard?limit=20');
  if(!r.ok)throw new Error('HTTP '+r.status);
  const d=await r.json();
  const items=Array.isArray(d)?d:(d.items||[]), top=items.slice(0,3), podium=$('#leaderboardPodium');
  const total=$('#rankTotalUsers'), topTime=$('#rankTopTime');
  if(total)total.textContent=String(items.length);
  if(topTime)topTime.textContent=rankShortTime(items.reduce((mx,x)=>Math.max(mx,Number(x.usageMinutes)||0),0));
  if(podium)podium.innerHTML=top.length?top.map((x,i)=>{
    const medals=['🥇','🥈','🥉'],mins=Number(x.usageMinutes)||0;
    return `<div class="podiumSlot p${i+1}" style="--rank-color:${esc(x.roleColor||['#f59e0b','#8b5cf6','#06b6d4'][i])}"><div class="podiumRank">#${i+1}</div><div class="podiumAvatar">${esc((x.displayName||'K').slice(0,1).toUpperCase())}</div><span class="podiumMedal">${medals[i]}</span><b>${esc(x.displayName||'K12 User')}</b><small>${rankTimeLabel(mins)}</small><div class="podiumBar"><i></i></div></div>`
  }).join(''):`<div class="emptyGift">${esc(settings.lang==='en'?'No ranking data yet.':'Chưa có dữ liệu xếp hạng.')}</div>`;
  el.innerHTML=items.length?items.map(x=>{
    const mins=Number(x.usageMinutes)||0,rank=Number(x.rank)||0;
    return `<div class="rankRow rankRowUltra"><div class="rankNum">${rank<=3?['🥇','🥈','🥉'][rank-1]:rank}</div><div class="rankAvatar" style="--rank-color:${esc(x.roleColor||'#7c3aed')}">${esc((x.displayName||'K').slice(0,1).toUpperCase())}</div><div class="rankName"><b>${esc(x.displayName||'K12 User')}</b><small>${esc(x.roleIcon||'●')} ${esc(rankRoleLabel(x.role))}</small></div><div class="rankTime"><strong>${rankTimeLabel(mins)}</strong><small>${settings.lang==='en'?'USAGE':'THỜI GIAN'}</small></div><div class="rankGlow"></div></div>`
  }).join(''):`<div class="emptyGift">${esc(settings.lang==='en'?'No ranking data yet.':'Chưa có dữ liệu xếp hạng.')}</div>`;
  return items;
 }catch(e){
  el.innerHTML=`<div class="emptyGift">${esc(settings.lang==='en'?'Unable to load the leaderboard.':'Không thể tải bảng xếp hạng.')}</div>`;
  return [];
 }
}
async function openTopup(){
 if(!settings.authToken)return openAccount();
 const en=settings.lang==='en';
 $('#modalTitle').textContent=en?'ADD BALANCE':'NẠP SỐ DƯ'; setModalIcon('💰');
 $('#modalBody').innerHTML=`<div class="aboutBox"><b>${en?'Direct balance top-up':'Nạp thẳng vào tài khoản'}</b><p class="small">${en?'No coupons or discounts apply to balance top-ups. Admin reviews the card proof before crediting your balance.':'Nạp số dư không dùng Coupon hay giảm giá. Admin sẽ kiểm tra bằng chứng trước khi cộng tiền.'}</p><label>${en?'Amount':'Mệnh giá nạp'}</label><select id="topupAmount" class="modalInput"><option value="10000">10.000đ</option><option value="20000">20.000đ</option><option value="50000">50.000đ</option><option value="100000">100.000đ</option><option value="200000">200.000đ</option></select><label style="display:block;margin-top:8px">${en?'Carrier':'Nhà mạng'}</label><select id="topupProvider" class="modalInput"><option>Viettel</option><option>Vinaphone</option><option>Mobifone</option><option>Khác</option></select><label style="display:block;margin-top:8px">Serial</label><input id="topupSerial" class="modalInput numericOnly" inputmode="numeric" maxlength="30" placeholder="6–30 chữ số"><label style="display:block;margin-top:8px">${en?'Reference':'Mã tham chiếu'}</label><input id="topupRef" class="modalInput numericOnly" inputmode="numeric" maxlength="30" placeholder="4–30 chữ số"><div class="modalActions" style="margin-top:10px"><button id="topupCancel" class="resetBtn">${esc(t('cancel'))}</button><button id="topupSend" class="saveBtn">${en?'SUBMIT TOP-UP':'GỬI YÊU CẦU NẠP'}</button></div></div>`;
 $('#modal').classList.add('open'); $('#topupCancel').onclick=()=>$('#modal').classList.remove('open');
 document.querySelectorAll('#modal .numericOnly').forEach(el=>el.addEventListener('input',()=>el.value=el.value.replace(/\D/g,'')));
 $('#topupSend').onclick=async()=>{const b=$('#topupSend');b.disabled=true;try{const r=await serverFetch('/api/topup-requests',{method:'POST',body:JSON.stringify({token:settings.authToken,amount:Number($('#topupAmount').value),provider:$('#topupProvider').value,serial:$('#topupSerial').value.trim(),reference:$('#topupRef').value.trim()})});const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||d.message||'Không thể gửi');$('#modal').classList.remove('open');toast(en?'✓ Top-up request sent.':'✓ Đã gửi yêu cầu nạp số dư.');}catch(e){b.disabled=false;toast(e.message)}};
}
async function openRedeem(){
 if(!settings.authToken)return openAccount();
 const en=settings.lang==='en'; $('#modalTitle').textContent=en?'REDEEM CODE':'NHẬP CODE NHẬN THƯỞNG'; setModalIcon('🎟');
 $('#modalBody').innerHTML=`<div class="aboutBox"><b>${en?'Redeem a reward code':'Nhập code để nhận thưởng'}</b><p class="small">${en?'A code may grant a Free Key, Premium time or account balance.':'Code có thể tặng Free Key, thời gian Premium hoặc cộng thẳng vào số dư.'}</p><input id="redeemCode" class="modalInput" maxlength="40" placeholder="K12-FREE-XXXX"><div class="modalActions" style="margin-top:10px"><button id="redeemCancel" class="resetBtn">${esc(t('cancel'))}</button><button id="redeemSend" class="saveBtn">${en?'REDEEM':'NHẬN THƯỞNG'}</button></div></div>`;
 $('#modal').classList.add('open'); $('#redeemCancel').onclick=()=>$('#modal').classList.remove('open');
 $('#redeemSend').onclick=async()=>{const b=$('#redeemSend');b.disabled=true;try{const r=await serverFetch('/api/redeem',{method:'POST',body:JSON.stringify({token:settings.authToken,code:$('#redeemCode').value.trim().toUpperCase()})});const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||'Code không hợp lệ');if(d.user){settings.balance=Number(d.user.balance)||0;settings.role=d.user.role||settings.role;settings.plan=d.user.premiumActive?'premium':settings.plan;settings.licenseExpires=d.user.premiumExpiresAt?new Date(d.user.premiumExpiresAt).getTime():settings.licenseExpires}if(d.license)settings.licenseKey=d.license.key;await save();updateAccount();$('#modal').classList.remove('open');toast(d.rewardType==='balance'?`✓ +${Number(d.amount||0).toLocaleString('vi-VN')}đ`: `✓ ${en?'Reward received!':'Đã nhận thưởng!'}`);loadNotifications()}catch(e){b.disabled=false;toast(e.message)}};
}
let communityTimer=0;
function updateCommunityCount(){const i=$('#communityInput'),c=$('#communityCount');if(i&&c)c.textContent=`${i.value.length}/500`}
async function loadCommunity(){
  const el=$('#communityMessages');if(!el)return;
  try{
    const r=await serverFetch('/api/community');if(!r.ok)throw new Error();
    const a=await r.json();const items=Array.isArray(a)?[...a].reverse():[];
    el.innerHTML=items.length?items.map(x=>{
      const color=esc(x.roleMeta?.color||'#94a3b8'),icon=esc(x.roleMeta?.icon||'●');
      const time=new Date(x.createdAt||Date.now()).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});
      const reactions=x.reactions&&typeof x.reactions==='object'?x.reactions:{};const emojis=['❤️','😂','🔥','👍','😍','😮','👏','🎉'];const reactionHtml=emojis.map(em=>{const ids=Array.isArray(reactions[em])?reactions[em]:[];return `<button class="chatReact ${settings.userId&&ids.includes(settings.userId)?'active':''}" data-id="${esc(x.id)}" data-emoji="${em}" title="${em}">${em}<span>${ids.length||''}</span></button>`}).join('');return `<div class="chatMsg"><div class="chatHead"><div class="chatAvatar" style="--chatColor:${color}">${icon}</div><div class="chatIdentity"><b>${esc(x.displayName||'K12 User')}</b><span style="color:${color}">${icon} ${esc(String(x.role||'user').toUpperCase())}</span><small>${time}</small></div><button class="chatReport" data-id="${esc(x.id)}" title="Báo cáo">⚑</button></div><div class="chatBubble">${esc(x.text)}</div><div class="chatReactions">${reactionHtml}</div></div>`;
    }).join(''):`<div class="emptyGift communityEmpty"><span>💬</span><b>${esc(t('communityEmpty'))}</b><small>${esc(t('communityEmptyHint'))}</small></div>`;
    el.querySelectorAll('.chatReact').forEach(b=>b.onclick=async()=>{if(!settings.authToken)return openAccount();b.disabled=true;try{const r=await serverFetch('/api/community/react',{method:'POST',body:JSON.stringify({token:settings.authToken,messageId:b.dataset.id,emoji:b.dataset.emoji})});const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||'Không thể thả cảm xúc');await loadCommunity()}catch(e){toast(e.message)}finally{b.disabled=false}});
    el.querySelectorAll('.chatReport').forEach(b=>b.onclick=async()=>{
      if(!settings.authToken)return openAccount();
      const reason=prompt(settings.lang==='en'?'Reason for report:':'Lý do báo cáo:');if(reason===null)return;
      try{const r=await serverFetch('/api/community/report',{method:'POST',body:JSON.stringify({token:settings.authToken,messageId:b.dataset.id,reason})});if(!r.ok)throw new Error('Không thể báo cáo');toast('✓ Đã gửi báo cáo.')}catch(e){toast(e.message)}
    });
    el.scrollTop=el.scrollHeight;
    const live=$('#communityOnline');if(live)live.textContent='● LIVE';
  }catch{el.innerHTML=`<div class="emptyGift communityEmpty"><span>⚠</span><b>${esc(t('communityOffline'))}</b><small>${esc(t('communityOfflineHint'))}</small></div>`;const live=$('#communityOnline');if(live)live.textContent='○ OFFLINE'}
}
async function sendCommunity(){
  if(!settings.authToken)return openAccount();
  const input=$('#communityInput'),text=input.value.trim();if(!text)return;
  const b=$('#communitySend');b.disabled=true;b.classList.add('isSending');
  try{const r=await serverFetch('/api/community',{method:'POST',body:JSON.stringify({token:settings.authToken,text})});const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||'Không thể gửi');input.value='';updateCommunityCount();await loadCommunity()}
  catch(e){toast(e.message)}
  finally{b.disabled=false;b.classList.remove('isSending')}
}
function activateTab(id,skipVisibility=false){
 if(!['video','premium','leaderboard','community'].includes(id))id='video';
 if(id==='video' && document.body.classList.contains('notK12')){
   const fallback=['premium','leaderboard','community'].find(x=>document.getElementById(x));
   id=fallback||'premium';
 }
 if(id==='premium')loadGift();
 if(id==='community')loadCommunity();
 if(id==='leaderboard')loadLeaderboard();
 const pages=[...document.querySelectorAll('.page')];
 const tabs=[...document.querySelectorAll('.tab')];
 pages.forEach(p=>p.classList.remove('active'));
 tabs.forEach(b=>b.classList.toggle('active',b.dataset.tab===id));
 const next=document.getElementById(id);
 if(next){void next.offsetWidth;next.classList.add('active')}
 settings.activeTab=id;save();
 if(!skipVisibility)updateK12Visibility();
}
function openPremium(){activateTab('premium')}
async function openPaymentRequest(){
 if(!settings.authToken)return openAccount();
 const en=settings.lang==='en';
 $('#modalTitle').textContent=en?'PREMIUM CHECKOUT':'THANH TOÁN PREMIUM';setModalIcon('💳');
 $('#modalBody').innerHTML=`<div class="aboutBox paymentModalCard">
 <div class="paymentMethodSwitch"><button id="payMethodCard" class="saveBtn" type="button">💳 ${en?'SCRATCH CARD':'THẺ CÀO'}</button><button id="payMethodBalance" class="outlineBtn" type="button">💰 ${en?'BALANCE':'SỐ DƯ'}</button></div>
 <div class="balanceCheckout" style="margin:8px 0;padding:10px 12px;border-radius:14px;background:rgba(124,58,237,.08);display:flex;justify-content:space-between;gap:8px"><span>${en?'Current balance':'Số dư hiện có'}</span><b id="payBalanceNow">${Number(settings.balance||0).toLocaleString('vi-VN')}đ</b></div>
 <label>${en?'Premium plan':'Gói Premium'}</label><select id="payPlan" class="modalInput" style="width:100%;margin-top:6px"><option value="monthly">${en?'Premium 1 month — 5,000đ':'Premium 1 tháng — 5.000đ'}</option><option value="lifetime">${en?'Premium lifetime — 35,000đ':'Premium vĩnh viễn — 35.000đ'}</option></select>
 <label style="display:block;margin-top:8px">${en?'Coupon code (optional)':'Mã coupon (không bắt buộc)'}</label><div style="display:flex;gap:6px;margin-top:6px"><input id="payCoupon" autocomplete="off" class="modalInput" style="width:100%;margin:0;text-transform:uppercase" maxlength="32" placeholder="K12NEW10"><button id="checkCoupon" class="outlineBtn" type="button">${en?'APPLY':'ÁP DỤNG'}</button></div><div id="couponResult" class="small" style="margin-top:6px;min-height:18px"></div>
 <div id="cardFields"><p class="paySafe">${en?'Enter only the card serial and payment reference. Never enter PIN, OTP or password. For real-money purchases, involve a parent/guardian.':'Chỉ nhập serial thẻ và mã tham chiếu. Không nhập PIN, OTP hoặc mật khẩu. Nếu dùng tiền thật, hãy nhờ phụ huynh/người giám hộ.'}</p><label style="display:block;margin-top:8px">${en?'Card denomination':'Mệnh giá thẻ'}</label><select id="payCardValue" class="modalInput" style="width:100%;margin-top:6px"><option value="10000">10.000đ</option><option value="20000">20.000đ</option><option value="50000">50.000đ</option><option value="100000">100.000đ</option><option value="200000">200.000đ</option><option value="500000">500.000đ</option></select><label style="display:block;margin-top:8px">${en?'Carrier':'Nhà mạng'}</label><select id="payProvider" class="modalInput" style="width:100%;margin-top:6px"><option>Viettel</option><option>Vinaphone</option><option>Mobifone</option><option>Khác</option></select><label style="display:block;margin-top:8px">${en?'Card serial (digits only)':'Serial thẻ (chỉ số)'}</label><input id="paySerial" inputmode="numeric" autocomplete="off" class="modalInput numericOnly" style="width:100%;margin-top:6px" maxlength="30" placeholder="${en?'Digits only — never PIN':'Chỉ nhập chữ số — không phải PIN'}"><label style="display:block;margin-top:8px">${en?'Payment reference (digits only)':'Mã tham chiếu (chỉ số)'}</label><input id="payRef" inputmode="numeric" autocomplete="off" class="modalInput numericOnly" style="width:100%;margin-top:6px" maxlength="30" placeholder="${en?'Digits only':'Chỉ nhập chữ số'}"><div id="changePreview" class="small" style="margin-top:7px"></div></div>
 <div id="balanceFields" style="display:none"><div id="balancePreview" class="small" style="margin-top:8px"></div></div>
 <small style="display:block;margin-top:8px">${en?'Balance payment activates immediately when sufficient. Scratch-card payment is reviewed by Admin; any approved leftover is added to your balance.':'Thanh toán bằng số dư sẽ kích hoạt ngay khi đủ tiền. Thẻ cào sẽ được Admin duyệt; tiền dư được duyệt sẽ cộng vào số dư.'}</small>
 <button id="sendPayment" class="saveBtn" style="width:100%;margin-top:10px">${en?'SEND PREMIUM REQUEST':'GỬI YÊU CẦU PREMIUM'}</button></div>`;
 $('#modal').classList.add('open');
 let method='card',checkedCoupon=null;
 const base=()=>$('#payPlan').value==='lifetime'?35000:5000;
 const finalAmount=()=>checkedCoupon?.finalAmount||base();
 const updateMethod=()=>{const card=method==='card';$('#cardFields').style.display=card?'block':'none';$('#balanceFields').style.display=card?'none':'block';$('#payMethodCard').className=card?'saveBtn':'outlineBtn';$('#payMethodBalance').className=card?'outlineBtn':'saveBtn';$('#sendPayment').textContent=card?(en?'SEND PREMIUM REQUEST':'GỬI YÊU CẦU PREMIUM'):(en?'PAY FROM BALANCE':'THANH TOÁN BẰNG SỐ DƯ');updatePreview()};
 const updatePreview=()=>{const amt=finalAmount(),bal=Math.max(0,Number(settings.balance)||0);if($('#changePreview')){const cv=Number($('#payCardValue')?.value||base());const change=cv-amt;$('#changePreview').textContent=change>=0?(en?`✓ Card ${cv.toLocaleString('vi-VN')}đ • leftover ${change.toLocaleString('vi-VN')}đ will be added to balance.`:`✓ Thẻ ${cv.toLocaleString('vi-VN')}đ • tiền dư ${change.toLocaleString('vi-VN')}đ sẽ cộng vào số dư.`):(en?`⚠ Card denomination is ${(-change).toLocaleString('vi-VN')}đ short.`:`⚠ Mệnh giá thẻ thiếu ${(-change).toLocaleString('vi-VN')}đ.`);$('#changePreview').style.color=change>=0?'#16a34a':'#dc2626'}if($('#balancePreview')){const diff=bal-amt;$('#balancePreview').textContent=diff>=0?(en?`✓ ${bal.toLocaleString('vi-VN')}đ → pay ${amt.toLocaleString('vi-VN')}đ → remaining ${diff.toLocaleString('vi-VN')}đ.`:`✓ ${bal.toLocaleString('vi-VN')}đ → trừ ${amt.toLocaleString('vi-VN')}đ → còn ${diff.toLocaleString('vi-VN')}đ.`):(en?`⚠ Not enough balance. Need ${(-diff).toLocaleString('vi-VN')}đ more.`:`⚠ Số dư chưa đủ. Cần thêm ${(-diff).toLocaleString('vi-VN')}đ.`);$('#balancePreview').style.color=diff>=0?'#16a34a':'#dc2626'}};
 $('#payMethodCard').onclick=()=>{method='card';updateMethod()};$('#payMethodBalance').onclick=()=>{method='balance';updateMethod()};
 $('#payPlan').onchange=()=>{checkedCoupon=null;$('#couponResult').textContent='';updatePreview()};$('#payCardValue').onchange=updatePreview;
 $('#checkCoupon').onclick=async()=>{const code=$('#payCoupon').value.trim().toUpperCase();if(!code){checkedCoupon=null;$('#couponResult').textContent='';updatePreview();return}try{const r=await serverFetch('/api/coupons/check',{method:'POST',body:JSON.stringify({code,amount:base()})});const d=await r.json().catch(()=>({}));if(!r.ok||!d.valid)throw new Error(d.message||d.error||'Coupon không hợp lệ');checkedCoupon=d;$('#couponResult').textContent=`✓ ${d.discountPercent}% • ${Number(d.finalAmount).toLocaleString('vi-VN')}đ`;$('#couponResult').style.color='#16a34a';updatePreview()}catch(e){checkedCoupon=null;$('#couponResult').textContent=e.message||'Coupon không hợp lệ';$('#couponResult').style.color='#dc2626';updatePreview()}};
 $('#payCoupon').addEventListener('input',()=>{checkedCoupon=null;$('#couponResult').textContent='';updatePreview()});
 document.querySelectorAll('.numericOnly').forEach(el=>el.addEventListener('input',()=>{el.value=el.value.replace(/\D/g,'')}));
 $('#sendPayment').onclick=async()=>{const amount=finalAmount();const btn=$('#sendPayment');btn.disabled=true;try{const clientToken=await getClientToken();let r,d;if(method==='card'){const serial=$('#paySerial').value.trim(),reference=$('#payRef').value.trim(),cv=Number($('#payCardValue').value||0);if(!/^\d{6,30}$/.test(serial))throw new Error(en?'Serial must contain 6–30 digits. Never enter a PIN.':'Serial phải gồm 6–30 chữ số. Không nhập PIN.');if(!/^\d{4,30}$/.test(reference))throw new Error(en?'Reference must contain 4–30 digits.':'Mã tham chiếu phải gồm 4–30 chữ số.');if(cv<amount)throw new Error(en?'Card denomination is too low.':'Mệnh giá thẻ không đủ để thanh toán.');btn.textContent=en?'SUBMITTING…':'ĐANG GỬI…';r=await serverFetch('/api/payment-requests',{method:'POST',body:JSON.stringify({clientToken,authToken:settings.authToken,amount,baseAmount:base(),couponCode:$('#payCoupon').value.trim().toUpperCase(),reference,serial,provider:$('#payProvider').value,plan:$('#payPlan').value,cardValue:cv})})}else{btn.textContent=en?'PAYING…':'ĐANG THANH TOÁN…';r=await serverFetch('/api/payment-balance',{method:'POST',body:JSON.stringify({clientToken,authToken:settings.authToken,amount,baseAmount:base(),couponCode:$('#payCoupon').value.trim().toUpperCase(),plan:$('#payPlan').value})})}d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.message||d.error||('HTTP '+r.status));if(d.user?.balance!==undefined)settings.balance=Number(d.user.balance)||0;if(d.license){settings.plan='premium';settings.licenseExpires=d.license.expiresAt?new Date(d.license.expiresAt).getTime():0;settings.licenseKey=d.license.key||settings.licenseKey;settings.role=d.user?.role||settings.role}await save();updateAccount();$('#modal').classList.remove('open');toast(method==='card'?(en?'✓ Request sent. Admin will review the card.':'✓ Đã gửi yêu cầu. Admin sẽ kiểm tra thẻ.'):(en?'✓ Premium activated and balance updated.':'✓ Premium đã kích hoạt và số dư đã cập nhật.'));loadNotifications()}catch(e){btn.disabled=false;btn.textContent=method==='card'?(en?'SEND PREMIUM REQUEST':'GỬI YÊU CẦU PREMIUM'):(en?'PAY FROM BALANCE':'THANH TOÁN BẰNG SỐ DƯ');toast(e.message||'Không thể thanh toán.')}};
 updateMethod();
}

async function openRewardRequest(taskId){
  const en=settings.lang==='en';
  $('#modalTitle').textContent=en?'PREMIUM TASK SUBMISSION':'GỬI BẰNG CHỨNG NHIỆM VỤ';
  setModalIcon('🎯');
  $('#modalBody').innerHTML=`
    <div class="aboutBox">
      <b>${en?'Submit your task proof':'Gửi bằng chứng hoàn thành nhiệm vụ'}</b>
      <p class="small">${en?'Capture the currently active tab. Never enter passwords, PINs or OTP codes.':'Chụp đúng tab đang mở. Không nhập mật khẩu, PIN hoặc OTP.'}</p>
      <label>${en?'Proof description':'Mô tả bằng chứng'}</label>
      <textarea id="rewardProof" class="modalInput" rows="4" maxlength="1200" style="width:100%;margin-top:6px;resize:vertical" placeholder="${en?'Describe what you completed…':'Mô tả bạn đã hoàn thành gì…'}"></textarea>
      <label style="display:block;margin-top:8px">${en?'Evidence link (optional)':'Link bằng chứng (nếu có)'}</label>
      <input id="rewardEvidence" class="modalInput" maxlength="500" style="width:100%;margin-top:6px" placeholder="https://…">
      <div id="rewardCaptureStatus" class="small" style="margin-top:8px">${en?'Capture any normal web tab, then send it to Admin.':'Bấm CHỤP ẢNH để chụp tab đang mở, sau đó gửi cho Admin.'}</div>
      <div id="rewardPreviewWrap" style="display:none;margin-top:10px"><img id="rewardPreview" alt="Proof screenshot" style="width:100%;max-height:180px;object-fit:cover;border-radius:14px;border:1px solid var(--line);display:block"></div>
      <div class="modalActions" style="margin-top:10px">
        <button id="rewardCancel" class="resetBtn">${esc(t('cancel'))}</button>
        <button id="rewardCapture" class="outlineBtn">${en?'📸 CAPTURE':'📸 CHỤP ẢNH'}</button>
        <button id="rewardSend" class="saveBtn">${en?'SEND PROOF':'GỬI BẰNG CHỨNG'}</button>
      </div>
    </div>`;
  $('#modal').classList.add('open');
  $('#rewardCancel').onclick=()=>$('#modal').classList.remove('open');
  let capturedScreenshot='';
  let capturedUrl='';
  const captureBtn=$('#rewardCapture'), sendBtn=$('#rewardSend'), status=$('#rewardCaptureStatus');
  captureBtn.onclick=async()=>{
    captureBtn.disabled=true;
    try{
      const target=await new Promise(resolve=>chrome.runtime.sendMessage({type:'GET_TARGET_TAB'},resolve));
      const tab=target?.tab;
      const url=String(tab?.url||'');
      if(!tab?.id) throw new Error(en?'No target web tab found. Open a web page and try again.':'Không tìm thấy tab web cần chụp. Hãy mở trang web rồi thử lại.');
      if(status)status.textContent=en?'Capturing the selected web tab…':'Đang chụp tab web đang được chọn…';
      const cap=await new Promise(resolve=>chrome.runtime.sendMessage({type:'CAPTURE_TARGET_TAB'},resolve));
      if(!cap?.ok) throw new Error(cap?.error|| (en?'Unable to capture the selected tab.':'Không thể chụp tab đã chọn.'));
      capturedScreenshot=cap.dataUrl;
      capturedUrl=url;
      const preview=$('#rewardPreview');
      if(preview)preview.src=capturedScreenshot;
      const wrap=$('#rewardPreviewWrap');
      if(wrap)wrap.style.display='block';
      if(status)status.textContent=en?'✓ Screenshot captured. You can send it now.':'✓ Đã chụp ảnh. Bạn có thể gửi ngay.';
    }catch(e){
      capturedScreenshot=''; capturedUrl='';
      if(status)status.textContent=e?.message||'';
      toast(e?.message|| (en?'Unable to capture this tab.':'Không thể chụp tab này.'));
    }finally{captureBtn.disabled=false;}
  };
  sendBtn.onclick=async()=>{
    sendBtn.disabled=true;
    try{
      if(!capturedScreenshot) throw new Error(en?'Capture a screenshot first.':'Hãy bấm CHỤP ẢNH trước.');
      const clientToken=await getClientToken();
      const body={taskId,clientToken,displayName:settings.displayName||settings.username||'K12 User',proof:$('#rewardProof').value.trim(),evidenceUrl:$('#rewardEvidence').value.trim(),sourceUrl:capturedUrl,screenshotData:capturedScreenshot};
      const r=await serverFetch('/api/reward-requests',{method:'POST',body:JSON.stringify(body)});
      const d=await r.json().catch(()=>({}));
      if(!r.ok)throw new Error(d.message||d.error||(en?'Submission failed.':'Gửi yêu cầu thất bại.'));
      $('#modal').classList.remove('open');
      toast(en?'✓ Task submitted. Waiting for Admin review.':'✓ Đã gửi nhiệm vụ. Chờ Admin duyệt.');
    }catch(e){toast(e?.message|| (en?'Unable to submit task.':'Không thể gửi nhiệm vụ.'));if(status)status.textContent=e?.message||'';}
    finally{sendBtn.disabled=false;}
  };

}
async function loadTasksForReward(){try{const r=await serverFetch('/api/tasks');if(!r.ok)throw 0;const tasks=await r.json();$('#modalTitle').textContent=settings.lang==='en'?'PREMIUM TASKS':'NHIỆM VỤ PREMIUM';setModalIcon('🎯');$('#modalBody').innerHTML=tasks.length?tasks.map(x=>`<div class="aboutBox"><b>${esc(x.title)}</b><p>${esc(x.description||'')}<br><b>+${x.rewardDays} days</b></p>${x.url?`<button class="outlineBtn" data-open="${esc(x.url)}">MỞ LINK</button>`:''}<button class="saveBtn" style="margin-top:6px;width:100%" data-task="${esc(x.id)}">${esc(t('reward'))}</button></div>`).join(''):`<div class="aboutBox">${esc(t('noGiveaway'))}</div>`;$('#modal').classList.add('open');$('#modalBody').querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>chrome.tabs.create({url:b.dataset.open}));$('#modalBody').querySelectorAll('[data-task]').forEach(b=>b.onclick=()=>openRewardRequest(b.dataset.task))}catch{toast(t('noServer'))}}
async function openSettings(){
 const themeText=settings.theme==='system'?(settings.lang==='en'?'AUTO • FOLLOW CHROME':'TỰ ĐỘNG • THEO CHROME'):settings.theme==='dark'?'DARK':'LIGHT';
 const motion=settings.motion?(settings.lang==='en'?'ON':'BẬT'):(settings.lang==='en'?'OFF':'TẮT');
 const isEn=settings.lang==='en';
 $('#modalTitle').textContent=t('settingsTitle');setModalIcon('⚙');
 $('#modalBody').innerHTML=`
 <div class="settingsHero"><div class="settingsHeroIcon">⚙</div><div><b>${isEn?'CONTROL CENTER':'CONTROL CENTER'}</b><strong>${isEn?'Personalize your K12 experience.':'Cá nhân hóa trải nghiệm K12 của bạn.'}</strong><small>${isEn?'Settings are saved automatically on this device.':'Mọi cài đặt được lưu tự động trên thiết bị này.'}</small></div><span class="settingsSaved"><i></i>${isEn?'SAVED':'ĐÃ LƯU'}</span></div>
 <div class="settingsSection"><div class="settingsSectionHead"><span>✦</span><div><b>${isEn?'APPEARANCE & MOTION':'GIAO DIỆN & HIỆU ỨNG'}</b><small>${isEn?'Visual style and animation preferences':'Phong cách hiển thị và hiệu ứng chuyển động'}</small></div></div>
 <div class="settingRow"><div><b>${esc(t('motion'))}</b><small>${isEn?'Smooth transitions, glow and card animations':'Chuyển cảnh mượt, glow và hiệu ứng card'}</small></div><button id="motionBtn" class="settingPill">${motion}</button></div>
 <div class="themePanel"><div class="themePanelHead"><div><b>${isEn?'THEME':'CHỦ ĐỀ'}</b><small>${isEn?'Choose a visual mode':'Chọn chế độ giao diện'}</small></div><span class="themeCurrent">${esc(themeText)}</span></div><div class="themeChoices"><button id="themeLight" class="themeChoice lightChoice ${settings.theme==='light'?'selected':''}"><span class="themePreview lightPreview"><i></i><i></i><i></i></span><strong>☀ LIGHT</strong><small>${isEn?'Bright glass':'Kính sáng'}</small><em>${settings.theme==='light'?'✓':''}</em></button><button id="themeDark" class="themeChoice darkChoice ${settings.theme==='dark'?'selected':''}"><span class="themePreview darkPreview"><i></i><i></i><i></i></span><strong>☾ DARK</strong><small>${isEn?'Neon glass':'Kính neon tối'}</small><em>${settings.theme==='dark'?'✓':''}</em></button></div><button id="themeSystem" class="themeAuto ${settings.theme==='system'?'selected':''}">${settings.theme==='system'?'✓ ':''}${isEn?'AUTO • Follow Chrome':'TỰ ĐỘNG • THEO CHROME'}</button></div></div>
 <div class="settingsSection"><div class="settingsSectionHead"><span>◈</span><div><b>${isEn?'GENERAL':'CÀI ĐẶT CHUNG'}</b><small>${isEn?'Language and saved preferences':'Ngôn ngữ và tùy chọn đã lưu'}</small></div></div>
 <div class="settingRow"><div><b>${esc(t('language'))}</b><small>${settings.lang==='vi'?'VIỆT NAM':'ENGLISH'}</small></div><button id="langBtn" class="settingPill">${settings.lang.toUpperCase()}</button></div>
 <div class="settingRow"><div><b>${isEn?'Video speed':'Tốc độ video'}</b><small>${isEn?'Current default speed':'Tốc độ mặc định hiện tại'}</small></div><span id="settingsSpeedValue" class="settingValue">${settings.speed}×</span></div>
 <div class="settingRow"><div><b>${isEn?'Always mute':'Luôn tắt tiếng'}</b><small>${isEn?'Saved automatically':'Được lưu tự động'}</small></div><span id="settingsMuteValue" class="settingValue">${settings.mute?'ON':'OFF'}</span></div></div>
 <div class="settingsSection"><div class="settingsSectionHead"><span>☁</span><div><b>${isEn?'SERVER':'MÁY CHỦ'}</b><small>${isEn?'Production connection':'Kết nối Production'}</small></div></div><div class="serverSettingCard"><div class="serverSettingDot"></div><div><b>${esc(settings.licenseServer)}</b><small>${isEn?'Server URL used by Premium, account and notifications':'URL server dùng cho Premium, tài khoản và thông báo'}</small></div><button id="serverBtn" class="outlineBtn">${isEn?'EDIT':'SỬA'}</button></div></div>
 <div class="settingsSection"><div class="settingsSectionHead"><span>★</span><div><b>${isEn?'PREMIUM':'PREMIUM'}</b><small>${isEn?'Plans and activation':'Gói và kích hoạt'}</small></div></div><div class="premiumSettingCard"><div><b>5.000đ / 35.000đ</b><small>${isEn?'1 month / Lifetime':'1 tháng / Vĩnh viễn'}</small></div><button id="premiumPriceBtn" class="outlineBtn">${isEn?'VIEW PLANS':'XEM GÓI'}</button></div></div>
 <div class="settingsSupportGrid"><button id="guideBtn" class="supportCard"><span>❔</span><b>${esc(t('helpTitle'))}</b><small>${isEn?'Step-by-step guide':'Hướng dẫn từng bước'}</small></button><button id="aboutBtn" class="supportCard"><span>ⓘ</span><b>${esc(t('aboutTitle'))}</b><small>${isEn?'Version and credits':'Phiên bản và thông tin'}</small></button></div>
 <div class="settingsFooter"><span>✓ ${isEn?'Changes are saved instantly':'Thay đổi được lưu ngay lập tức'}</span><button id="resetBtn" class="resetBtn">${isEn?'RESET SETTINGS':'KHÔI PHỤC CÀI ĐẶT'}</button></div>`;
 $('#modal').classList.add('open');
 const markSaved=()=>{const el=document.querySelector('.settingsSaved');if(el){el.classList.remove('pulse');void el.offsetWidth;el.classList.add('pulse');}};
 $('#motionBtn').onclick=async()=>{settings.motion=!settings.motion;await save();theme();markSaved();openSettings()};
 const chooseTheme=async v=>{settings.theme=v;await save();theme();markSaved();openSettings()};
 $('#themeLight').onclick=()=>chooseTheme('light');$('#themeDark').onclick=()=>chooseTheme('dark');$('#themeSystem').onclick=()=>chooseTheme('system');
 $('#langBtn').onclick=async()=>{settings.lang=settings.lang==='vi'?'en':'vi';await save();applyLang();updateAccount();openSettings()};
 $('#serverBtn').onclick=openServerSettings;$('#premiumPriceBtn').onclick=openPremium;$('#guideBtn').onclick=openHelp;$('#aboutBtn').onclick=openAbout;
 syncVideoDashboard();$('#resetBtn').onclick=async()=>{const keep={authToken:settings.authToken,username:settings.username,displayName:settings.displayName,role:settings.role,balance:settings.balance,email:settings.email,emailVerified:settings.emailVerified,plan:settings.plan,licenseKey:settings.licenseKey,licenseExpires:settings.licenseExpires,licenseServer:settings.licenseServer,clientToken:settings.clientToken,notificationReadIds:settings.notificationReadIds};settings={...DEFAULT,...keep};await save();theme();applyLang();renderSpeeds();toggles();await send({type:'SET_MUTE',value:settings.mute});await send({type:'SET_AUTO_NEXT',value:settings.autoNext});toast(isEn?'✓ Settings restored.':'✓ Đã khôi phục cài đặt.');openSettings()};
}
function openHelp(){const en=settings.lang==='en';$('#modalTitle').textContent=t('helpTitle');setModalIcon('❔');$('#modalBody').innerHTML=`<div class="proDoc"><div class="docHero"><span>❔</span><div><b>${en?'K12 QUICK GUIDE':'HƯỚNG DẪN NHANH K12'}</b><small>${en?'Everything you need to get started':'Tất cả những gì bạn cần để bắt đầu'}</small></div></div><div class="docStep"><i>01</i><div><b>${en?'VIDEO CONTROL':'ĐIỀU KHIỂN VIDEO'}</b><p>${en?'Open K12Online, choose a lesson, then use speed, play/pause, seek and mute controls.':'Mở K12Online, chọn bài học rồi dùng tốc độ, phát/tạm dừng, tua và tắt tiếng.'}</p></div></div><div class="docStep"><i>02</i><div><b>${en?'ACCOUNT':'TÀI KHOẢN'}</b><p>${en?'Sign in to sync Premium, balance, role and account data.':'Đăng nhập để đồng bộ Premium, số dư, quyền và dữ liệu tài khoản.'}</p></div></div><div class="docStep"><i>03</i><div><b>${en?'PREMIUM & REWARDS':'PREMIUM & QUÀ TẶNG'}</b><p>${en?'Use License Keys, Premium requests, tasks, giveaways and Redeem Codes from PRO & REWARDS.':'Dùng License Key, yêu cầu Premium, nhiệm vụ, Giveaway và Redeem Code trong PRO & QUÀ.'}</p></div></div><div class="docStep"><i>04</i><div><b>${en?'SETTINGS':'CÀI ĐẶT'}</b><p>${en?'Theme, motion, language and server settings are saved automatically on this device.':'Giao diện, hiệu ứng, ngôn ngữ và server được lưu tự động trên thiết bị này.'}</p></div></div><div class="docTip">🛡️ ${en?'Never share your password, recovery code or OTP.':'Không chia sẻ mật khẩu, mã khôi phục hoặc OTP.'}</div></div>`;$('#modal').classList.add('open')}
function openAbout(){const en=settings.lang==='en',v=chrome.runtime.getManifest().version;$('#modalTitle').textContent=t('aboutTitle');setModalIcon('ⓘ');$('#modalBody').innerHTML=`<div class="proDoc"><div class="aboutBrand"><div class="aboutLogo">K12</div><div><b>K12 SPEED CONTROLLER</b><small>${en?'CONTROL • STUDY • FLOW':'ĐIỀU KHIỂN • HỌC TẬP • TỐC ĐỘ'}</small></div></div><div class="aboutStats"><div><b>v${esc(v)}</b><small>${en?'VERSION':'PHIÊN BẢN'}</small></div><div><b>OFFICIAL</b><small>${en?'RELEASE':'BẢN PHÁT HÀNH'}</small></div><div><b>100%</b><small>${en?'LOCAL UI':'GIAO DIỆN'}</small></div></div><div class="aboutBox"><b>${en?'About this extension':'Về tiện ích'}</b><p>${esc(t('about'))}</p></div><div class="docTip">✦ ${en?'Built for a clean, fast and polished learning experience.':'Được xây dựng để mang lại trải nghiệm học tập gọn, nhanh và chuyên nghiệp.'}</div></div>`;$('#modal').classList.add('open')}
function openServerSettings(){ $('#modalTitle').textContent=t('serverTitle');setModalIcon('☁');$('#modalBody').innerHTML=`<p>${esc(t('serverDesc'))}</p><label>${esc(t('serverUrl'))}</label><input id="serverUrlInput" class="modalInput" style="width:100%;margin-top:6px" value="${esc(settings.licenseServer)}"><div class="modalActions"><button id="cancelServer" class="resetBtn">${esc(t('cancel'))}</button><button id="saveServer" class="saveBtn">${esc(t('saveServer'))}</button></div>`;$('#modal').classList.add('open');$('#cancelServer').onclick=()=>$('#modal').classList.remove('open');$('#saveServer').onclick=()=>{settings.licenseServer=$('#serverUrlInput').value.trim().replace(/\/$/,'');save();$('#modal').classList.remove('open');toast('✓ Saved')}}
async function refreshLicenseServerHint(){const el=$('#licenseHint');if(!el)return;const base=String(settings.licenseServer||'').trim().replace(/\/$/,'');if(!base){el.textContent=settings.lang==='en'?'⚠ Set your Vercel Server URL in Settings.':'⚠ Hãy nhập Server URL Vercel trong Cài đặt.';el.style.color='#d97706';return}el.textContent=(settings.lang==='en'?'Server: ':'Server: ')+base+' • '+(settings.lang==='en'?'Checking…':'Đang kiểm tra…');try{const r=await fetch(base+'/api/health',{cache:'no-store'});if(!r.ok)throw 0;el.textContent=(settings.lang==='en'?'✓ License server online: ':'✓ License server đang hoạt động: ')+base;el.style.color='#16a34a'}catch{el.textContent=(settings.lang==='en'?'⚠ Server offline. Check your Vercel Server URL.':'⚠ Server đang ngoại tuyến. Kiểm tra Server URL Vercel.');el.style.color='#d97706'}}

async function activateLicense(){const key=$('#licenseInput').value.trim();if(!key)return toast(settings.lang==='en'?'Enter a License Key.':'Nhập License Key.');try{const clientToken=await getClientToken();const r=await serverFetch('/api/license/validate',{method:'POST',body:JSON.stringify({key,authToken:settings.authToken,clientToken})});const d=await r.json().catch(()=>({}));if(!r.ok||!d.valid){if(d.reason==='limit')throw new Error(d.message||'License Key đã đạt giới hạn người sử dụng.');throw new Error(settings.lang==='en'?'Invalid key or server unavailable.':'Key không hợp lệ hoặc server chưa sẵn sàng.')}settings.plan='premium';settings.licenseKey=key;settings.licenseExpires=d.expires_at?new Date(d.expires_at).getTime():0;await save();updateAccount();renderSpeeds();toast(settings.lang==='en'?'✓ Premium activated':'✓ Đã kích hoạt Premium');showPremiumActivationCutscene();}catch(e){toast(e.message|| (settings.lang==='en'?'Invalid key or server unavailable.':'Key không hợp lệ hoặc server chưa sẵn sàng.'))}}
async function reloadBalance(){
 if(!settings.authToken){toast(settings.lang==='en'?'Please sign in first.':'Hãy đăng nhập trước.');return;}
 const btn=$('#reloadBalance');
 if(btn){btn.disabled=true;btn.classList.add('loading');btn.textContent='↻ '+(settings.lang==='en'?'LOADING…':'ĐANG TẢI…');}
 try{
  const ok=await syncProfile();
  if(!ok)throw new Error(settings.lang==='en'?'Unable to refresh account balance.':'Không thể tải lại số dư.');
  const bal=new Intl.NumberFormat('vi-VN').format(Math.max(0,Number(settings.balance)||0))+'đ';
  if($('#accountBalanceValue'))$('#accountBalanceValue').textContent=bal;
  if($('#reloadBalance'))$('#reloadBalance').textContent='↻ '+(settings.lang==='en'?'RELOAD BALANCE':'RELOAD SỐ DƯ');
  toast((settings.lang==='en'?'✓ Balance updated: ':'✓ Đã cập nhật số dư: ')+bal);
 }catch(e){
  toast(e.message||'Không thể tải số dư.');
 }finally{
  if(btn){btn.disabled=false;btn.classList.remove('loading');btn.textContent='↻ '+(settings.lang==='en'?'RELOAD BALANCE':'RELOAD SỐ DƯ');}
 }
}
async function openEmailSettings(){const email=String(settings.email||'');$('#modalTitle').textContent=settings.lang==='en'?'EMAIL & RECOVERY':'EMAIL & KHÔI PHỤC';setModalIcon('✉');$('#modalBody').innerHTML=`<div class="loginIntro"><span class="loginGlow">✉</span><div><b>${settings.lang==='en'?'Recovery email':'Email khôi phục'}</b><small>${settings.lang==='en'?'Use it to recover your account if you forget your password.':'Dùng email này để lấy lại tài khoản khi quên mật khẩu.'}</small></div></div><label>${settings.lang==='en'?'Email address':'Địa chỉ email'}</label><input id="accountEmail" type="email" class="modalInput" style="width:100%;margin:6px 0 8px" value="${esc(email)}" placeholder="name@example.com"><div id="emailStatus" class="passwordHint">${email?(settings.emailVerified?(settings.lang==='en'?'✓ Email verified':'✓ Email đã xác minh'):(settings.lang==='en'?'Not verified':'Chưa xác minh')):(settings.lang==='en'?'No recovery email yet.':'Chưa có email khôi phục.')}</div><div class="modalActions"><button id="saveEmail" class="saveBtn">${settings.lang==='en'?'SAVE EMAIL':'LƯU EMAIL'}</button>${email&&!settings.emailVerified?'<button id="verifyEmail" class="outlineBtn">XÁC MINH</button>':''}</div><div id="verifyBox" style="display:none;margin-top:10px"><input id="emailCode" class="modalInput" style="width:100%" inputmode="numeric" maxlength="6" placeholder="Mã 6 số"><button id="confirmEmail" class="saveBtn" style="width:100%;margin-top:8px">XÁC NHẬN</button></div>`;$('#modal').classList.add('open');const saveEmail=async()=>{const e=$('#accountEmail').value.trim();if(!e)return toast('Nhập email.');const r=await serverFetch('/api/auth/profile',{method:'PATCH',body:JSON.stringify({token:settings.authToken,email:e})});const d=await r.json().catch(()=>({}));if(!r.ok)return toast(d.error||'Không thể lưu email.');settings.email=e.toLowerCase();settings.emailVerified=false;await save();toast('✓ Email đã lưu');openEmailSettings()};$('#saveEmail').onclick=saveEmail;const sendCode=async()=>{const r=await serverFetch('/api/auth/email/send-code',{method:'POST',body:JSON.stringify({token:settings.authToken})});const d=await r.json().catch(()=>({}));if(!r.ok)return toast(d.error||'Không thể gửi mã email.');$('#verifyBox').style.display='block';toast('✓ Đã gửi mã xác minh vào email.')};if($('#verifyEmail'))$('#verifyEmail').onclick=sendCode;$('#confirmEmail').onclick=async()=>{const r=await serverFetch('/api/auth/email/verify',{method:'POST',body:JSON.stringify({token:settings.authToken,code:$('#emailCode').value.trim()})});const d=await r.json().catch(()=>({}));if(!r.ok)return toast(d.error||'Mã xác minh không đúng.');settings.emailVerified=true;await save();toast('✓ Email đã xác minh');openEmailSettings()}}
async function openAccount(){const logged=!!settings.authToken;if(logged)await syncProfile();$('#modalTitle').textContent=logged?'TÀI KHOẢN':'ĐĂNG NHẬP / ĐĂNG KÝ';setModalIcon(logged?'👤':'🔐');if(logged){const role=String(settings.role||'user');const meta=roleMeta(role);const balance=Math.max(0,Number(settings.balance)||0);const premium=String(settings.plan)==='premium';const expiry=settings.licenseExpires?new Date(settings.licenseExpires).toLocaleDateString(settings.lang==='en'?'en-GB':'vi-VN'):'—';$('#modalBody').innerHTML=`<div class="accountDashboard accountUltra"><div class="accountTopRail"><span>● ACCOUNT CENTER</span><b>${premium?'PREMIUM ACTIVE':'FREE PLAN'}</b></div><div class="accountMini accountHeroMini"><div class="avatar ${meta.cls}">${esc((settings.displayName||settings.username||'U').slice(0,1).toUpperCase())}</div><div class="accountIdentity"><b>${esc(settings.displayName||settings.username)}</b><small>@${esc(settings.username)} <span class="rolePill ${meta.cls}">${esc(meta.icon)} ${esc(role.toUpperCase())}</span></small></div><div class="accountOnlineDot" title="Online"></div></div><div class="accountStats"><div class="accountStat"><span>💰</span><small>${settings.lang==='en'?'BALANCE':'SỐ DƯ'}</small><b id="accountBalanceValue">${new Intl.NumberFormat('vi-VN').format(balance)}đ</b></div><div class="accountStat"><span>★</span><small>${settings.lang==='en'?'PLAN':'GÓI'}</small><b>${premium?'PREMIUM':'FREE'}</b></div><div class="accountStat"><span>⌛</span><small>${settings.lang==='en'?'EXPIRES':'HẠN'}</small><b>${esc(expiry)}</b></div></div><div class="accountSectionLabel">QUICK ACTIONS</div><div class="accountQuickGrid"><button id="accountPremium" class="accountQuick primary">★ <span>${settings.lang==='en'?'PRO & REWARDS':'PRO & QUÀ'}</span></button><button id="accountCommunity" class="accountQuick">💬 <span>${settings.lang==='en'?'COMMUNITY':'CỘNG ĐỒNG'}</span></button><button id="accountReload" class="accountQuick">↻ <span>${settings.lang==='en'?'RELOAD BALANCE':'RELOAD SỐ DƯ'}</span></button></div><div class="accountSectionLabel">ACCOUNT SETTINGS</div><div class="accountManage"><button id="renameAccount" class="outlineBtn">✎ ${settings.lang==='en'?'EDIT NAME':'ĐỔI TÊN'}</button><button id="changePass" class="outlineBtn">🔑 ${settings.lang==='en'?'PASSWORD':'ĐỔI MẬT KHẨU'}</button><button id="emailAccount" class="outlineBtn">✉ ${settings.lang==='en'?'RECOVERY EMAIL':'EMAIL KHÔI PHỤC'}</button></div><button id="logoutAccount" class="resetBtn accountLogout">↪ ${settings.lang==='en'?'SIGN OUT':'ĐĂNG XUẤT'}</button></div>`;$('#modal').classList.add('open');$('#accountPremium').onclick=()=>{$('#modal').classList.remove('open');openPremium()};$('#accountCommunity').onclick=()=>{$('#modal').classList.remove('open');activateTab('community')};$('#accountReload').onclick=reloadBalance;$('#renameAccount').onclick=()=>accountForm('rename');$('#changePass').onclick=()=>accountForm('password');$('#emailAccount').onclick=()=>openEmailSettings();$('#logoutAccount').onclick=async()=>{try{await serverFetch('/api/auth/logout',{method:'POST',body:JSON.stringify({token:settings.authToken})})}catch{}settings.authToken='';settings.userId='';settings.username='';settings.displayName='';settings.role='user';settings.balance=0;settings.plan='free';settings.licenseKey='';settings.licenseExpires=0;settings.email='';settings.emailVerified=false;settings.lastRewardRequestId='';await save();updateAccount();renderSpeeds();$('#modal').classList.remove('open');toast(settings.lang==='en'?'✓ Signed out.':'✓ Đã đăng xuất.');};return}accountForm('login')}

function accountForm(mode){
  let register=mode==='register';
  $('#modalTitle').textContent=register?t('register'):mode==='login'?t('login'):mode==='rename'?(settings.lang==='en'?'CHANGE DISPLAY NAME':'ĐỔI TÊN HIỂN THỊ'):(settings.lang==='en'?'CHANGE PASSWORD':'ĐỔI MẬT KHẨU');
  setModalIcon(register?'✨':mode==='login'?'🔐':mode==='rename'?'✎':'🔑');
  if(mode==='rename'){
    $('#modalBody').innerHTML=`<label>${esc(t('displayName'))}</label><input id="accName" class="modalInput" style="width:100%;margin-top:6px" placeholder="${esc(t('displayName'))}"><button id="accSave" class="saveBtn" style="width:100%;margin-top:9px">${esc(t('save'))}</button>`;
    $('#modal').classList.add('open');
    $('#accSave').onclick=async()=>{const name=$('#accName').value.trim();if(!name)return toast(settings.lang==='en'?'Enter a display name.':'Nhập tên hiển thị.');const r=await serverFetch('/api/auth/profile',{method:'PATCH',body:JSON.stringify({token:settings.authToken,displayName:name})});if(!r.ok)return toast(settings.lang==='en'?'Unable to change display name.':'Không thể đổi tên hiển thị.');settings.displayName=name;await save();updateAccount();$('#modal').classList.remove('open');toast('✓ '+t('saved'))};return
  }
  if(mode==='password'){
    $('#modalBody').innerHTML=`<div class="passwordHint">${esc(t('registerHint'))}</div><label>${esc(t('password'))}</label><div class="authPassWrap"><input id="oldPass" type="password" class="modalInput passwordToggleInput" style="width:100%;margin:6px 0 7px;padding-right:44px" placeholder="${esc(settings.lang==='en'?'Current password':'Mật khẩu hiện tại')}"><button type="button" class="authEye" data-password-target="oldPass" aria-label="Show password" title="Show password"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.2 12s3.6-6 9.8-6 9.8 6 9.8 6-3.6 6-9.8 6-9.8-6-9.8-6Z"/><circle cx="12" cy="12" r="2.8"/></svg></button></div><label>${esc(settings.lang==='en'?'New password':'Mật khẩu mới')}</label><div class="authPassWrap"><input id="newPass" type="password" class="modalInput passwordToggleInput" style="width:100%;margin-top:6px;padding-right:44px" placeholder="${esc(settings.lang==='en'?'New password':'Mật khẩu mới')}"><button type="button" class="authEye" data-password-target="newPass" aria-label="Show password" title="Show password"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.2 12s3.6-6 9.8-6 9.8 6 9.8 6-3.6 6-9.8 6-9.8-6-9.8-6Z"/><circle cx="12" cy="12" r="2.8"/></svg></button></div><button id="accSave" class="saveBtn" style="width:100%;margin-top:9px">${esc(settings.lang==='en'?'CHANGE PASSWORD':'ĐỔI MẬT KHẨU')}</button>`;
    $('#modal').classList.add('open');
    $('#accSave').onclick=async()=>{const np=$('#newPass').value;if(!passwordStrong(np))return toast(settings.lang==='en'?'Password must be at least 9 characters and include letters, numbers and a special character.':'Mật khẩu phải có ít nhất 9 ký tự, gồm chữ, số và ký tự đặc biệt.');const r=await serverFetch('/api/auth/password',{method:'POST',body:JSON.stringify({token:settings.authToken,oldPassword:$('#oldPass').value,newPassword:np})});if(!r.ok)return toast(settings.lang==='en'?'Current password is incorrect or the new password is invalid.':'Mật khẩu hiện tại không đúng hoặc mật khẩu mới chưa hợp lệ.');$('#modal').classList.remove('open');toast(settings.lang==='en'?'✓ Password changed.':'✓ Đã đổi mật khẩu.')};return
  }
  let submitAuth=async()=>{};
  const renderAuth=()=>{
    $('#modalBody').innerHTML=`<div class="authCard">
      <div class="authHero"><div class="authIcon">${register?'✦':'🔐'}</div><div><div class="authEyebrow">K12 ACCOUNT</div><b>${esc(register?t('register'):t('login'))}</b><small>${esc(register?'Tạo tài khoản để đồng bộ Premium, số dư và xếp hạng.':t('loginOnlyHint'))}</small></div></div>
      <div class="authTabs"><button type="button" id="authLoginTab" class="${register?'':'active'}">${esc(t('login'))}</button><button type="button" id="authRegisterTab" class="${register?'active':''}">${esc(t('register'))}</button></div>
      <label>${esc(register?t('username'):(settings.lang==='en'?'Username or email':'Tên đăng nhập hoặc email'))}</label>
      <input id="accUser" autocomplete="username" class="modalInput authInput" style="width:100%;margin:6px 0 10px" placeholder="${esc(t('username'))}">
      <label>${esc(t('password'))}</label>
      <div class="authPassWrap"><input id="accPass" autocomplete="${register?'new-password':'current-password'}" type="password" class="modalInput authInput passwordToggleInput" style="width:100%;margin:6px 0 0;padding-right:44px" placeholder="${esc(t('password'))}"><button id="toggleAccPass" type="button" class="authEye" data-password-target="accPass" aria-label="Show password" title="Show password"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.2 12s3.6-6 9.8-6 9.8 6 9.8 6-3.6 6-9.8 6-9.8-6-9.8-6Z"/><circle cx="12" cy="12" r="2.8"/></svg></button></div>
      ${register?`<div class="passMeter"><div class="passMeterTrack"><i id="passMeterBar"></i></div><span id="passMeterText">Mật khẩu chưa nhập</span></div>
      <label style="margin-top:9px">Email khôi phục <span class="authOptional">TÙY CHỌN</span></label>
      <input id="accEmail" type="email" autocomplete="email" class="modalInput authInput" style="width:100%;margin:6px 0 7px" placeholder="name@example.com">
      <div class="authHint">Email giúp xác minh tài khoản và dùng tính năng quên mật khẩu.</div>`:''}
      <div class="modalActions authActions"><button id="loginDo" class="saveBtn authPrimary">${esc(register?t('register'):t('login'))}</button></div>
      ${!register?`<button id="forgotPassword" class="resetBtn authForgot" style="width:100%">${settings.lang==='en'?'FORGOT PASSWORD?':'QUÊN MẬT KHẨU?'}</button>`:''}
    </div>`;
    $('#modal').classList.add('open');
    $('#loginDo').onclick=submitAuth;
    $('#authLoginTab').onclick=()=>{if(register){register=false;renderAuth()}};
    $('#authRegisterTab').onclick=()=>{if(!register){register=true;renderAuth()}};
    $('#toggleAccPass').onclick=()=>{
      const input=$('#accPass'),btn=$('#toggleAccPass'),visible=input.type==='text';
      input.type=visible?'password':'text';
      btn.innerHTML=visible?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.2A10.7 10.7 0 0 1 12 5c6.2 0 9.8 7 9.8 7a17.8 17.8 0 0 1-3.3 3.9M6.1 6.1C3.7 7.8 2.2 12 2.2 12s3.6 6 9.8 6c1.7 0 3.2-.5 4.5-1.1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.2 12s3.6-6 9.8-6 9.8 6 9.8 6-3.6 6-9.8 6-9.8-6-9.8-6Z"/><circle cx="12" cy="12" r="2.8"/></svg>';
      input.focus();
    };
    if(register){
      $('#accPass').addEventListener('input',()=>{
        const value=$('#accPass').value;
        const score=(value.length>=9?1:0)+(/[A-Za-z]/.test(value)?1:0)+(/\d/.test(value)?1:0)+(/[^A-Za-z\d]/.test(value)?1:0);
        const labels=['Mật khẩu chưa nhập','Cần thêm ký tự','Tạm ổn','Khá mạnh','Mật khẩu mạnh'];
        $('#passMeterBar').style.width=(score*25)+'%';
        $('#passMeterText').textContent=labels[score];
        $('#passMeterText').className=score>=4?'strong':score>=3?'medium':'weak';
      });
    }else{
      $('#forgotPassword').onclick=()=>forgotPasswordForm();
    }
  };
  renderAuth();
  submitAuth=async()=>{
    const u=$('#accUser').value.trim(),pw=$('#accPass').value;
    if(!u||!pw)return toast(settings.lang==='en'?'Enter username and password.':'Nhập tên đăng nhập và mật khẩu.');
    if(register&&!passwordStrong(pw))return toast(settings.lang==='en'?'Password must be at least 9 characters and include letters, numbers and a special character.':'Mật khẩu phải có ít nhất 9 ký tự, gồm chữ, số và ký tự đặc biệt.');
    if(register&&!/^[a-zA-Z0-9_.-]{3,32}$/.test(u))return toast(settings.lang==='en'?'Username: 3–32 letters, numbers, dot, underscore or hyphen only.':'Tên đăng nhập: 3–32 ký tự, chỉ gồm chữ, số, dấu chấm, gạch dưới hoặc gạch ngang.');
    const path=register?'/api/auth/register':'/api/auth/login';
    try{
      const r=await serverFetch(path,{method:'POST',body:JSON.stringify({username:u,password:pw,displayName:u,email:register?String($('#accEmail')?.value||'').trim():undefined})});
      const raw=await r.text();
      let d={};try{d=raw?JSON.parse(raw):{}}catch{}
      if(!r.ok){
        const msg=String(d.error||d.message||'').trim();
        return toast(msg||`${settings.lang==='en'?'Server error':'Lỗi máy chủ'} (${r.status})`);
      }
      if(!d.token||!d.user)return toast(settings.lang==='en'?'Server returned an invalid registration response.':'Máy chủ trả về dữ liệu đăng ký không hợp lệ.');
      settings.authToken=d.token;settings.rememberLogin=true;settings.userId=d.user.id||d.user.userId||settings.userId||'';settings.username=d.user.username;settings.displayName=d.user.displayName||d.user.username;settings.role=d.user.role;settings.email=d.user.email||'';settings.emailVerified=!!d.user.emailVerified;settings.balance=Math.max(0,Number(d.user.balance)||0);settings.plan=d.user.premiumActive?'premium':'free';settings.licenseExpires=d.user.premiumExpiresAt?new Date(d.user.premiumExpiresAt).getTime():0;await save();await syncProfile();updateAccount();$('#modal').classList.remove('open');toast(register?(settings.lang==='en'?'✓ Account created.':'✓ Tạo tài khoản thành công.'):(settings.lang==='en'?'✓ Signed in.':'✓ Đăng nhập thành công.'));
    }catch(e){toast(e?.message|| (settings.lang==='en'?'Unable to connect to the production server.':'Không thể kết nối máy chủ Production.'));}
  };
  $('#loginDo').onclick=submitAuth;
}
function forgotPasswordForm(){setModalIcon('🔑');$('#modalTitle').textContent=settings.lang==='en'?'RECOVER ACCOUNT':'KHÔI PHỤC TÀI KHOẢN';$('#modalBody').innerHTML=`<div class="loginIntro"><span class="loginGlow">🔑</span><div><b>${settings.lang==='en'?'Forgot password?':'Quên mật khẩu?'}</b><small>${settings.lang==='en'?'We will send a 6-digit code to your verified email.':'Chúng tôi sẽ gửi mã 6 số tới email đã xác minh.'}</small></div></div><label>${esc(t('username'))}</label><input id="forgotUser" class="modalInput" style="width:100%;margin:6px 0 8px" value="${esc(settings.username||'')}"><label>Email</label><input id="forgotEmail" type="email" class="modalInput" style="width:100%;margin:6px 0 8px"><button id="sendReset" class="saveBtn" style="width:100%">${settings.lang==='en'?'SEND RECOVERY CODE':'GỬI MÃ KHÔI PHỤC'}</button><div id="resetBox" style="display:none;margin-top:10px"><input id="resetCode" class="modalInput" style="width:100%;margin:6px 0 8px" inputmode="numeric" maxlength="6" placeholder="Mã 6 số"><div class="authPassWrap"><input id="newResetPass" type="password" class="modalInput passwordToggleInput" style="width:100%;margin:6px 0 8px;padding-right:44px" placeholder="${esc(t('password'))}"><button type="button" class="authEye" data-password-target="newResetPass" aria-label="Show password" title="Show password"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.2 12s3.6-6 9.8-6 9.8 6 9.8 6-3.6 6-9.8 6-9.8-6-9.8-6Z"/><circle cx="12" cy="12" r="2.8"/></svg></button></div><button id="resetPassword" class="saveBtn" style="width:100%">${settings.lang==='en'?'RESET PASSWORD':'ĐẶT LẠI MẬT KHẨU'}</button></div>`;$('#modal').classList.add('open');$('#sendReset').onclick=async()=>{const username=$('#forgotUser').value.trim(),email=$('#forgotEmail').value.trim();if(!username||!email)return toast('Nhập username và email.');const r=await serverFetch('/api/auth/forgot-password',{method:'POST',body:JSON.stringify({username,email})});const d=await r.json().catch(()=>({}));if(!r.ok)return toast(d.error||'Không thể gửi mã.');$('#resetBox').style.display='block';toast('✓ Đã gửi mã khôi phục vào email.')};$('#resetPassword').onclick=async()=>{const username=$('#forgotUser').value.trim(),email=$('#forgotEmail').value.trim(),code=$('#resetCode').value.trim(),pw=$('#newResetPass').value;if(!passwordStrong(pw))return toast(settings.lang==='en'?'Password must be at least 9 characters and include letters, numbers and a special character.':'Mật khẩu phải có ít nhất 9 ký tự, gồm chữ, số và ký tự đặc biệt.');const r=await serverFetch('/api/auth/reset-password',{method:'POST',body:JSON.stringify({username,email,code,newPassword:pw})});const d=await r.json().catch(()=>({}));if(!r.ok)return toast(d.error||'Không thể đặt lại mật khẩu.');settings.username=username.toLowerCase();settings.email=email.toLowerCase();await save();toast('✓ Đổi mật khẩu thành công. Hãy đăng nhập lại.');accountForm('login')}}
function openAdmin(){const base=String(settings.licenseServer||'').trim().replace(/\/$/,'');if(!base){toast(settings.lang==='en'?'Set Vercel Server URL in Settings first.':'Hãy nhập Server URL Vercel trong Cài đặt trước.');return}chrome.tabs.create({url:base+'/admin'})}
document.addEventListener('click',(e)=>{
  const btn=e.target.closest?.('.authEye[data-password-target]');
  if(!btn)return;
  if(btn.id==='toggleAccPass')return;
  e.preventDefault();
  e.stopPropagation();
  const input=document.getElementById(btn.getAttribute('data-password-target'));
  if(!input)return;
  input.type=input.type==='text'?'password':'text';
  const visible=input.type==='text';
  btn.innerHTML=visible?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.2A10.7 10.7 0 0 1 12 5c6.2 0 9.8 7 9.8 7a17.8 17.8 0 0 1-3.3 3.9M6.1 6.1C3.7 7.8 2.2 12 2.2 12s3.6 6 9.8 6c1.7 0 3.2-.5 4.5-1.1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.2 12s3.6-6 9.8-6 9.8 6 9.8 6-3.6 6-9.8 6-9.8-6-9.8-6Z"/><circle cx="12" cy="12" r="2.8"/></svg>';
  btn.setAttribute('aria-label',visible?'Hide password':'Show password');
  btn.setAttribute('title',visible?'Hide password':'Show password');
  input.focus({preventScroll:true});
},true);

function userInteractionFX(){
 const targets='button,.quickStrip span,.speed,.toggle,.tab';
 document.addEventListener('pointerdown',e=>{
   const el=e.target.closest(targets); if(!el || el.disabled || document.body.classList.contains('noMotion')) return;
   el.classList.add('rippleHost');
   const r=el.getBoundingClientRect(), dot=document.createElement('i'); dot.className='uiRipple';
   dot.style.left=(e.clientX-r.left)+'px'; dot.style.top=(e.clientY-r.top)+'px';
   el.appendChild(dot); setTimeout(()=>dot.remove(),650);
 },{passive:true});
 document.querySelectorAll('.tab').forEach(tab=>tab.addEventListener('click',()=>{
   document.querySelectorAll('.tab').forEach(x=>x.classList.remove('tabSwitching'));
   tab.classList.add('tabSwitching'); setTimeout(()=>tab.classList.remove('tabSwitching'),460);
 }));
 document.querySelectorAll('.quickStrip span').forEach((chip,i)=>chip.style.setProperty('--chip-delay',(-i*.9)+'s'));
}
function showPremiumActivationCutscene(){const el=$('#premiumCutscene');if(!el)return;const title=$('#premiumCutsceneTitle'),sub=$('#premiumCutsceneSub'),status=$('#premiumCutsceneStatus');const en=settings.lang==='en';if(title)title.textContent=en?'PREMIUM ACTIVATED':'PREMIUM ĐÃ KÍCH HOẠT';if(sub)sub.textContent=en?'K12 PRO ENGINE IS NOW ONLINE':'K12 PRO ENGINE ĐÃ TRỰC TUYẾN';if(status)status.textContent=en?'5× • 6× • CUSTOM SPEED UNLOCKED':'ĐÃ MỞ 5× • 6× • TỐC ĐỘ TÙY CHỈNH';el.hidden=false;el.classList.remove('play');void el.offsetWidth;el.classList.add('play');const close=()=>{el.classList.remove('play');setTimeout(()=>{el.hidden=true},420)};clearTimeout(window.__premiumCutsceneTimer);window.__premiumCutsceneTimer=setTimeout(close,3600);el.onclick=close;}

function startIntro(){const el=document.getElementById('introSplash');if(!el)return;const reduce=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;const done=()=>el.classList.add('hide');if(reduce){setTimeout(done,500)}else{setTimeout(done,3300)}}

document.addEventListener('DOMContentLoaded',()=>{userInteractionFX();startIntro();chrome.storage.local.get(DEFAULT,async v=>{settings={...DEFAULT,...v};if(!settings.licenseServer||/^https?:\/\/localhost(?::\d+)?$/i.test(String(settings.licenseServer).trim())||/^(?:https?:\/\/)?k12-speed-controller(?:\.vercel\.app)?$/i.test(String(settings.licenseServer).trim())){settings.licenseServer=DEFAULT_SERVER_URL;await save()}if(!settings.motion||settings.motionFixVersion!==1){settings.motion=true;settings.motionFixVersion=1;await save()}settings.speed=Math.min(6,Math.max(.5,Number(settings.speed)||2));theme();applyLang();updateAccount();renderSpeeds();toggles();bindToggles();bindCustomSpeed();startVideoEngineAnimations();startVideoReactorAnimations();await updateK12Visibility();const initial=['video','premium','leaderboard','community'].includes(settings.activeTab)?settings.activeTab:'video';activateTab(initial);if(settings.authToken){syncProfile().then(ok=>{if(!ok&&settings.rememberLogin){/* keep local session for transient server outages */}})}refreshLicenseServerHint();pollState();setInterval(pollState,900);setInterval(updateK12Visibility,1000);setInterval(async()=>{if(settings.authToken){try{await serverFetch('/api/usage/heartbeat',{method:'POST',body:JSON.stringify({token:settings.authToken,minutes:1})})}catch{}}},60000);loadNotifications();setInterval(pollRemoteChanges,5000);});document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>{if(b.disabled)return;animateTap(b);activateTab(b.dataset.tab)});const notificationButton=$('#notifications');if(notificationButton){notificationButton.onclick=null;notificationButton.addEventListener('click',async e=>{e.preventDefault();e.stopPropagation();const btn=e.currentTarget;const items=await loadNotifications({allowPopup:false});openNotifications(items);},{capture:true});}$('#premiumBtn').onclick=()=>{animateTap($('#premiumBtn'));openPremium()};$('#lifetimeBtn').onclick=()=>{$('#buyBtn')?.click()};$('#accountBtn').onclick=()=>{animateTap($('#accountBtn'));openAccount()};$('#theme').onclick=async(e)=>{e.preventDefault();e.stopPropagation();animateTap($('#theme'));const current=resolvedTheme();settings.theme=current==='dark'?'light':'dark';await save();theme();};$('#lang').onclick=()=>{settings.lang=settings.lang==='vi'?'en':'vi';save();applyLang();updateAccount()};$('#help').onclick=()=>{animateTap($('#help'));openSettings()};$('#settings').onclick=()=>{animateTap($('#settings'));openSettings()};$('#closeModal').onclick=()=>{animateTap($('#closeModal'));$('#modal').classList.remove('open')};$('#play').onclick=()=>videoCmd('TOGGLE_PLAY');$('#back10').onclick=()=>videoCmd('SEEK_RELATIVE',-10);$('#forward10').onclick=()=>videoCmd('SEEK_RELATIVE',10);$('#prevVideo').onclick=()=>videoCmd('PREV_VIDEO');$('#nextVideo').onclick=()=>videoCmd('NEXT_VIDEO');$('#seek').oninput=e=>{e.target.style.setProperty('--seek-progress',(Number(e.target.value)/10)+'%');videoCmd('SEEK',+e.target.value/1000)};$('#volume').oninput=e=>videoCmd('VOLUME',+e.target.value/100);$('#mutePlayer').onclick=async()=>{const next=!videoState.muted;settings.mute=next;toggles();await save();await videoCmd('SET_MUTE',next);await pollState()};$('#activateBtn').onclick=activateLicense;$('#buyBtn').onclick=openPaymentRequest;$('#rewardBtn').onclick=loadTasksForReward;$('#openTasks').onclick=loadTasksForReward;$('#refreshGift').onclick=loadGift;$('#adminPortal').onclick=openAdmin;$('#topupBtn').onclick=openTopup;$('#redeemBtn').onclick=openRedeem;$('#communitySend').onclick=sendCommunity;if($('#communityRefresh'))$('#communityRefresh').onclick=()=>loadCommunity();if($('#communityInput')){const ci=$('#communityInput');ci.addEventListener('input',updateCommunityCount);ci.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendCommunity()}});updateCommunityCount()}if($('#emojiToggle')){const et=$('#emojiToggle'),ep=$('#emojiPicker');et.onclick=()=>{ep.hidden=!ep.hidden;et.classList.toggle('active',!ep.hidden)};document.querySelectorAll('.emojiPick').forEach(b=>b.onclick=()=>{const ci=$('#communityInput');ci.value+=b.dataset.emoji;ci.focus();updateCommunityCount();ep.hidden=true;et.classList.remove('active')});document.addEventListener('click',e=>{if(!e.target.closest('.emojiBar')){ep.hidden=true;et.classList.remove('active')}})}if(!communityTimer){communityTimer=setInterval(()=>{if($('#community')?.classList.contains('active'))loadCommunity()},12000)};});
