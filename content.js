const english=[
 ['Percepta','Wearable sensing','A soft belt holds a flexible sensor against the abdomen to track changes in pressure. The specimen isolates the sensing layer.','The sensing layer','A laser-induced graphene trace on an Ecoflex substrate changes resistance as the patch stretches. A flexible circuit reads the signal and sends it over Bluetooth.','Reading a trend','The concept pairs a reference measurement with relative changes in resistance. The prototype explores trends and has not been validated for clinical use.'],
 ['Maize Resonance','Bio-design','Can a brief electrical treatment before planting and sound during growth change how maize seedlings develop?','From seed to shoot','The experiment separates two moments in cultivation. Seeds receive an electric field treatment before germination. Sound stimulation follows during growth.','What to measure','Germination rate and root length provide two ways of comparing seedlings. The roots in the vitrine illustrate what was measured. The drawings below show the solar collector and acoustic device designed for the field.'],
 ['Parcel','AI & interaction','A planner that adjusts when a task runs late, a meeting moves or your energy changes.','A plan that can change','A spoken task becomes a block of time with a deadline, duration and dependencies. When the day changes, the planner protects fixed commitments and moves flexible work.','At the desk','A desktop focus timer links the next planned task to the act of starting it. This model imagines a physical companion with a single orange dial.'],
 ['Fold / Carry','Mobility','A folding electric scooter that doubles as a two-wheel shopping trolley.','One trip, two loads','An everyday journey can begin with a laptop and end with several bags of groceries. The design explores how one frame can serve both parts of the trip.','Changing modes','A pivoting footboard and folding handlebar let the frame change configuration. A collapsible basket holds the shopping and folds down for storage.'],
 ['Five More Minutes','Robotics & IoT','A mobile phone stand that turns the familiar request for five more minutes into a physical change of distance.','A small ritual','Place the phone on the stand and give a thumbs-up. The proposed interaction starts a five-minute countdown, then the stand rolls toward the edge of the desk.','Prototype study','The project explored weight sensing, camera-based gestures and motion. The miniature focuses on the camera and two-wheel drive.'],
 ['Mobile Clinic','Service design','A travelling clinic designed to bring check-ups closer to remote communities in the Greater Liangshan region.','A clinic on a route','The proposal adapts a bus for scheduled visits. Equipment and consultation space travel together, reducing the distance people need to travel for a routine check-up.','Beyond the vehicle','The service also considers health records, local support and an emergency call pathway. The scale model represents the travelling unit.']
]

const chinese=[
 ['腹压感知贴片','柔性传感','Percepta 用可调腰带把柔性传感器固定在腹部，探索如何连续观察腹压变化。柜中单独陈列了传感层。','把拉伸转成信号','在 Ecoflex 硅胶上制作激光诱导石墨烯传感层。贴片随腹部形变，柔性电路采集电阻变化，再通过蓝牙传到显示端。','如何读懂曲线','方案用一次参考测量做标定，随后观察电阻的相对变化。模型用于展示原型思路，尚未经过临床验证。'],
 ['玉米共鸣','生物设计','播种前的电场处理和生长时的声音刺激，会怎样影响一粒玉米种子？','两个实验阶段','Maize Resonance 把刺激分在两个时段。发芽前对种子做电场处理，幼苗生长时再引入声音刺激。','观察指标','比较各组的萌发率与根长。玻璃罩下的根系对应测量指标。下方原稿展示了田间使用的太阳能集能叶片和声学装置。'],
 ['Parcel 时间助手','AI 与交互','任务超时、会议改期，或者突然没了精力，Parcel 会根据剩下的时间重新安排今天。','会变动的计划','通过语音输入任务、截止时间、预计用时和依赖关系。条件改变后，优先保留固定安排，再调整可移动的任务。','回到书桌','桌面番茄钟把下一项计划和开始行动连起来。柜内的旋钮计时器是对实体交互的设想。'],
 ['折叠滑板车','出行设计','一辆可以在电动滑板车和双轮购物推车之间切换的代步工具。','从通勤到采购','出门只背一个电脑包，回来时却多了几袋食材。Fold / Carry 探索如何让同一副车架适应这两种负载。','结构切换','踏板绕转轴翻起，把手折叠，购物篮展开。使用结束后，可以收拢并直立靠放在玄关。'],
 ['再给我五分钟','机器人与物联网','一台能移动的手机支架。五分钟到了，手机就从手边移开一点。','使用情境','把手机放上支架，竖起拇指开始倒计时。设想中，时间结束后支架会载着手机向桌边移动。','原型探索','Five More Minutes 探索了重量感知、摄像头手势识别与运动控制。模型着重展示摄像头和双轮底盘。'],
 ['移动诊所','服务设计','把一辆公交车改造成巡回体检车，让大凉山偏远地区的居民在离家更近的地方接受常规检查。','随车出发的诊室','把检查设备、问诊空间与定期巡诊路线结合起来，减少居民为基础检查往返奔波的时间。','车辆之外','服务方案还考虑了健康档案、本地支持和紧急求助。这里的缩比模型代表巡回服务中的移动单元。']
]
english.push(
 ['Machine families','Generative design','How can a new machine tool look related to an existing product line while keeping its own proportions?','Shape and control','My undergraduate project used Stable Diffusion 1.5, ControlNet and LoRA to study product-family styling. Structure drawings guided the outline while the training images supplied visual details.','Evaluation','I considered image similarity alongside expert judgement, with particular attention to shared features across different machine bodies.'],
 ['Parking permissions','Interaction research','How much of a parking decision would a driver hand over to an AI assistant?','In the interview','Scenario cards varied what an assistant could do, from sorting spaces to extending a session or paying within a budget.','A decision boundary','Some interviewees welcomed help finding and ranking options but wanted to confirm payments and personal information themselves.'],
 ['Personalised learning','Computer science','A study of personalised federated learning with different data distributions across clients.','Comparing approaches','My computer science minor project explored FedAvg, Ditto, FedALA and DisPFL. Each method makes a different choice about which information to share across clients.','Research question','How can a shared model support individual clients when their local examples differ?'])
chinese.push(
 ['机床家族化设计','生成式设计','新机型在保留自身比例的同时，怎样延续同一家族的造型特征？','造型与控制','工业设计本科毕业设计使用 Stable Diffusion 1.5、ControlNet 和 LoRA 探索机床造型。通过结构线稿约束轮廓，用训练图像传递家族细节。','评价视角','将图像相似度与专家判断结合，观察不同机身上的共性特征。'],
 ['停车授权研究','交互研究','当 AI 助手帮忙停车时，驾驶者愿意交出多少决策权？','情境访谈','用情境卡逐步改变助手的权限，从检索和排序车位，到延长停车时间，再到在预算内付款。','决策边界','部分受访者愿意让助手筛选车位，但希望在付款或提交个人信息之前亲自确认。'],
 ['个性化联邦学习','计算机科学','研究当不同客户端的数据分布存在差异时，如何让共同训练的模型适应各自的需求。','方法比较','计算机辅修毕业设计围绕 FedAvg、Ditto、FedALA 和 DisPFL 展开，关注不同方法在共享信息和保留个性化参数上的选择。','研究问题','当每个客户端拥有的样本都不相同时，共享模型怎样服务于个体？'])
const order=[4,1,0,2,5,3,6,7,8]
const profile={
 en:{
 labels:['Contact','Timeline','Résumé'],
 contact:'Based in London. For project enquiries or collaboration, send me a message on LinkedIn. My code and experiments live on GitHub.',
 intro:'I’m Tianjing Ren, a design engineer in London. I work across industrial design, embedded electronics and interaction design.',
 history:[['2026 – 2027','Imperial College London','MSc Design Engineering, Dyson School of Design Engineering. Current studies in sensing, prototyping and design research.'],['2025','KUKA Home · Hangzhou','Design intern in the upholstered bed division. Worked on product concepts, modelling, renders and samples.'],['2025','Imperial × Royal College of Art','Design for Global Challenges summer school. Our Mobile Clinic team received the Most Realistic Design Award.'],['2022 – 2026','Xi’an Jiaotong University','Industrial Design, Joint School of Design and Innovation. Minor in Computer Science.']],
 tools:'Product modelling and rendering · SolidWorks, Rhino, Blender\nInteraction and prototyping · Figma, Unity, ESP32\nProgramming · Python, OpenCV',
 print:'Print / Save PDF',skills:'Tools & methods',title:'Design Engineering',city:'London, UK'},
 zh:{
 labels:['联系方式','经历档案','个人简历'],
 contact:'我目前在伦敦学习设计工程。项目交流与合作可以通过 LinkedIn 联系我，也可以在 GitHub 查看我的代码与实验。',
 intro:'我是任恬静，在伦敦学习设计工程。我关注实体产品、嵌入式电子与人机交互之间的联系。',
 history:[['2026 – 2027','帝国理工学院','戴森设计工程学院，设计工程硕士在读。研究与实践方向包括传感、原型开发与设计研究。'],['2025','顾家家居 · 杭州','软床事业部设计实习，参与方案构思、产品建模、渲染与打样。'],['2025','帝国理工学院 × 皇家艺术学院','参加 Design for Global Challenges 暑校，移动诊所小组获 Most Realistic Design Award。'],['2022 – 2026','西安交通大学','米兰理工联合学院，工业设计本科，辅修计算机科学与技术。']],
 tools:'产品建模与渲染 · SolidWorks、Rhino、Blender\n交互与原型 · Figma、Unity、ESP32\n编程 · Python、OpenCV',
 print:'打印 / 保存为 PDF',skills:'工具与方法',title:'设计工程硕士',city:'英国 · 伦敦'}
}
;
