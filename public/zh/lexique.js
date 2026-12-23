/* ============================================================
   XUÉ ZHŌNGWÉN — Lexique par thème (flashcards FR → chinois)
   [caractères, français, [variantes acceptées]]
   Réponse acceptée en caractères ou en pinyin (tons facultatifs).
   ============================================================ */

const LEXIQUE_RAW = [
  { id: "food", label: "Manger et boire", words: [
    ["咖啡", "le café"], ["茶", "le thé"], ["水", "l'eau"], ["牛奶", "le lait", ["奶"]],
    ["啤酒", "la bière"], ["葡萄酒", "le vin", ["红酒"]], ["果汁", "le jus de fruits", ["水果汁"]], ["米饭", "le riz (cuit)", ["饭", "白饭", "白米饭"]],
    ["面条", "les nouilles", ["面"]], ["面包", "le pain"], ["饺子", "les raviolis chinois", ["水饺"]], ["鸡蛋", "l'œuf", ["蛋"]],
    ["鸡肉", "le poulet (viande)", ["鸡"]], ["牛肉", "le bœuf"], ["猪肉", "le porc"], ["鱼", "le poisson", ["鱼肉"]],
    ["虾", "la crevette", ["虾子", "大虾"]], ["蔬菜", "les légumes", ["菜", "青菜"]], ["水果", "les fruits"], ["苹果", "la pomme"],
    ["香蕉", "la banane"], ["西瓜", "la pastèque"], ["西红柿", "la tomate", ["番茄"]], ["土豆", "la pomme de terre", ["马铃薯"]],
    ["糖", "le sucre", ["白糖"]], ["盐", "le sel", ["食盐"]], ["辣", "piquant", ["很辣", "辛辣"]], ["好吃", "bon (à manger)", ["很好吃", "美味", "真好吃"]],
    ["饭馆", "le restaurant", ["餐厅", "饭店", "餐馆", "酒楼"]], ["菜单", "le menu, la carte (restaurant)", ["菜谱", "菜牌"]], ["早饭", "le petit-déjeuner", ["早餐", "早点"]], ["晚饭", "le dîner", ["晚餐"]],
  ]},
  { id: "home", label: "Maison et logement", words: [
    ["家", "la maison (chez soi)", ["家里"]], ["房子", "le logement", ["住房", "住宅"]], ["公寓", "l'appartement", ["公寓房"]], ["别墅", "la villa"],
    ["房间", "la chambre, la pièce", ["屋子", "房", "屋"]], ["厨房", "la cuisine (pièce)"], ["客厅", "le salon", ["起居室"]], ["卫生间", "la salle de bain", ["洗手间", "浴室", "厕所"]],
    ["床", "le lit"], ["桌子", "la table", ["桌"]], ["椅子", "la chaise", ["椅"]], ["沙发", "le canapé"],
    ["门", "la porte"], ["窗户", "la fenêtre", ["窗子", "窗"]], ["钥匙", "la clé"], ["房东", "le propriétaire (qui loue)", ["房主"]],
    ["房租", "le loyer", ["租金"]], ["租", "louer (un logement)", ["租房", "租房子"]], ["搬家", "déménager", ["搬"]], ["合租", "la colocation", ["合住", "一起租房"]],
    ["邻居", "le voisin", ["街坊"]], ["楼", "l'étage, l'immeuble", ["层", "楼层", "大楼", "楼房"]], ["花园", "le jardin", ["园子"]], ["游泳池", "la piscine", ["泳池"]],
  ]},
  { id: "time", label: "Temps, jours et mois", words: [
    ["今天", "aujourd'hui"], ["昨天", "hier"], ["明天", "demain"], ["后天", "après-demain"],
    ["现在", "maintenant", ["目前", "此刻"]], ["早上", "le matin", ["早晨"]], ["中午", "midi", ["正午"]], ["下午", "l'après-midi"],
    ["晚上", "le soir", ["晚间", "夜晚"]], ["周末", "le week-end"], ["星期一", "lundi", ["周一", "礼拜一"]], ["星期二", "mardi", ["周二", "礼拜二"]],
    ["星期三", "mercredi", ["周三", "礼拜三"]], ["星期四", "jeudi", ["周四", "礼拜四"]], ["星期五", "vendredi", ["周五", "礼拜五"]], ["星期六", "samedi", ["周六", "礼拜六"]],
    ["星期天", "dimanche", ["星期日", "周日", "礼拜天", "礼拜日"]], ["一月", "janvier"], ["二月", "février"], ["三月", "mars"],
    ["四月", "avril"], ["五月", "mai"], ["六月", "juin"], ["七月", "juillet"],
    ["八月", "août"], ["九月", "septembre"], ["十月", "octobre"], ["十一月", "novembre"],
    ["十二月", "décembre"], ["去年", "l'année dernière"], ["今年", "cette année"], ["明年", "l'année prochaine"],
    ["小时", "l'heure (durée)", ["钟头", "个小时"]], ["分钟", "la minute", ["分"]], ["以前", "avant, autrefois", ["之前", "从前", "过去"]], ["以后", "après, plus tard", ["之后", "后来"]],
  ]},
  { id: "people", label: "Famille et gens", words: [
    ["爸爸", "papa", ["爸", "父亲", "老爸"]], ["妈妈", "maman", ["妈", "母亲", "老妈"]], ["父母", "les parents", ["爸爸妈妈", "爸妈", "父母亲"]], ["哥哥", "le grand frère", ["哥", "大哥"]],
    ["姐姐", "la grande sœur", ["姐", "大姐"]], ["弟弟", "le petit frère", ["弟", "小弟"]], ["妹妹", "la petite sœur", ["妹", "小妹"]], ["儿子", "le fils"],
    ["女儿", "la fille (enfant)"], ["奶奶", "la grand-mère (paternelle)", ["祖母"]], ["爷爷", "le grand-père (paternel)", ["祖父"]], ["朋友", "l'ami", ["友人"]],
    ["男朋友", "le petit ami", ["男友"]], ["女朋友", "la petite amie", ["女友"]], ["老师", "le professeur", ["教师"]], ["学生", "l'élève, l'étudiant"],
    ["同事", "le collègue"], ["老板", "le patron", ["上司", "领导"]], ["医生", "le médecin", ["大夫", "医师"]], ["律师", "l'avocat (métier)"],
    ["孩子", "l'enfant", ["小孩", "小孩子", "儿童", "小朋友"]], ["人", "la personne"], ["男人", "l'homme (pas le mari)", ["男的", "男士", "男性"]], ["女人", "la femme (pas l'épouse)", ["女的", "女士", "女性"]],
  ]},
  { id: "travel", label: "Transports et voyage", words: [
    ["飞机", "l'avion"], ["火车", "le train", ["列车"]], ["地铁", "le métro"], ["公交车", "le bus", ["公共汽车", "巴士", "公车", "公交"]],
    ["出租车", "le taxi", ["的士", "计程车"]], ["船", "le bateau", ["轮船", "船只"]], ["自行车", "le vélo", ["单车", "脚踏车"]], ["车", "la voiture", ["汽车", "轿车", "小汽车", "车子"]],
    ["机场", "l'aéroport"], ["火车站", "la gare"], ["酒店", "l'hôtel", ["宾馆", "旅馆", "旅店", "饭店"]], ["护照", "le passeport"],
    ["行李", "les bagages"], ["票", "le billet, le ticket (train, avion, musée)", ["车票", "机票", "火车票", "飞机票", "门票"]], ["地图", "la carte (géographique), le plan"], ["海边", "la plage, le bord de mer", ["海滩", "沙滩", "海滨"]],
    ["左边", "à gauche", ["左", "左面", "左侧", "在左边"]], ["右边", "à droite", ["右", "右面", "右侧", "在右边"]], ["前面", "devant", ["前边", "前", "前头", "在前面"]], ["后面", "derrière", ["后边", "后", "后头", "在后面"]],
    ["旁边", "à côté", ["边上", "在旁边"]], ["远", "loin", ["很远", "遥远"]], ["近", "près", ["很近", "附近", "不远"]], ["旅行", "voyager, le voyage", ["旅游"]],
    ["中国", "la Chine"], ["法国", "la France"], ["西班牙", "l'Espagne"], ["北京", "Pékin"],
  ]},
  { id: "body", label: "Corps, santé et sport", words: [
    ["头", "la tête", ["脑袋"]], ["眼睛", "les yeux", ["眼", "双眼"]], ["手", "la main"], ["脚", "le pied"],
    ["腿", "la jambe"], ["膝盖", "le genou", ["膝"]], ["肚子", "le ventre", ["腹部", "肚"]], ["身体", "le corps, la santé", ["健康"]],
    ["疼", "avoir mal", ["痛", "很疼", "很痛", "疼痛"]], ["生病", "tomber malade", ["病了", "得病", "生病了"]], ["发烧", "avoir de la fièvre", ["发热", "发烧了"]], ["感冒", "le rhume", ["伤风", "感冒了"]],
    ["药", "le médicament", ["药品", "药物"]], ["医院", "l'hôpital"], ["药店", "la pharmacie", ["药房"]], ["受伤", "se blesser", ["受伤了", "受了伤"]],
    ["运动", "le sport, faire du sport", ["体育", "做运动", "锻炼", "体育运动"]], ["跑步", "courir", ["跑"]], ["游泳", "nager", ["游", "游水"]], ["足球", "le football"],
    ["健身房", "la salle de sport", ["健身中心", "健身馆"]], ["比赛", "le match", ["球赛", "竞赛"]], ["赢", "gagner (un match)", ["赢了", "获胜", "胜利", "打赢"]], ["累", "fatigué", ["很累", "疲倦", "疲惫", "疲劳", "累了"]],
  ]},
  { id: "work", label: "Travail et technologie", words: [
    ["工作", "le travail, travailler", ["上班", "干活"]], ["公司", "l'entreprise", ["企业"]], ["会议", "la réunion", ["会"]], ["上班", "aller au travail", ["去上班", "去工作"]],
    ["下班", "finir le travail", ["下班了"]], ["电脑", "l'ordinateur", ["计算机"]], ["手机", "le téléphone portable", ["移动电话", "手提电话"]], ["应用", "l'application (téléphone)", ["软件", "应用程序", "app"]],
    ["网站", "le site web"], ["密码", "le mot de passe"], ["链接", "le lien (internet)", ["网络链接"]], ["消息", "le message", ["信息", "讯息"]],
    ["电话", "le téléphone (appel)", ["电话机"]], ["邮件", "l'e-mail", ["电子邮件", "电邮", "电子信"]], ["充电", "recharger (la batterie)", ["充"]], ["下载", "télécharger", ["下载了"]],
    ["钱", "l'argent", ["金钱"]], ["银行", "la banque"], ["快递", "le colis, la livraison", ["包裹", "送货", "送快递"]], ["地址", "l'adresse"],
    ["人工智能", "l'intelligence artificielle", ["AI"]], ["广告", "la publicité"], ["免费", "gratuit", ["不要钱", "不用钱"]], ["客户", "le client", ["顾客", "客人"]],
  ]},
  { id: "weather", label: "Météo, saisons et adjectifs", words: [
    ["天气", "le temps (météo)"], ["下雨", "pleuvoir", ["下雨了", "雨"]], ["下雪", "neiger", ["下雪了"]], ["刮风", "y avoir du vent", ["有风", "刮风了", "起风"]],
    ["晴天", "le beau temps", ["好天气", "天气好", "晴"]], ["冷", "froid", ["很冷", "寒冷"]], ["热", "chaud", ["很热"]], ["春天", "le printemps"],
    ["夏天", "l'été"], ["秋天", "l'automne"], ["冬天", "l'hiver"], ["太阳", "le soleil"],
    ["大", "grand (taille d'un objet)", ["很大"]], ["小", "petit (taille d'un objet)", ["很小"]], ["多", "beaucoup, nombreux", ["很多", "许多", "好多", "大量"]], ["少", "peu", ["很少", "不多"]],
    ["好", "bien, bon", ["很好", "好的"]], ["贵", "cher (prix)", ["很贵", "昂贵"]], ["便宜", "bon marché", ["很便宜", "不贵"]], ["快", "rapide", ["很快", "快速", "迅速"]],
    ["慢", "lent", ["很慢", "缓慢"]], ["新", "nouveau", ["很新", "新的"]], ["旧", "vieux (objet)", ["很旧", "旧的"]], ["漂亮", "joli, beau", ["很漂亮", "好看", "美丽", "美", "很美", "很好看"]],
    ["开心", "content, joyeux", ["高兴", "快乐", "愉快", "很开心", "很高兴", "很快乐"]], ["难过", "triste", ["伤心", "悲伤", "很难过", "很伤心", "难受"]], ["容易", "facile", ["简单", "很容易", "很简单", "不难"]], ["难", "difficile", ["困难", "很难", "不容易", "不简单"]],
  ]},
];

const LEXIQUE = LEXIQUE_RAW.map(l => ({
  id: l.id, label: l.label,
  words: l.words.map(([zh, fr, alt]) => ({ zh, fr, alt: alt || [] })),
}));
