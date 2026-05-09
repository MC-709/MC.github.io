/**
 * 成语在线查询大全 — 成语数据库
 * 收录常见成语，含拼音、释义、出处、例句
 * 数据来源：公开词典整理
 * 如需增删成语，直接修改下方 IDIOM_DB 数组即可
 */
var IDIOM_DB = [
  {
    "word":"画蛇添足","pinyin":"huà shé tiān zú",
    "meaning":"比喻做了多余的事，非但无益，反而不合适。也比喻虚构事实，无中生有。",
    "source":"《战国策·齐策二》",
    "example":"这篇文章的结尾有些画蛇添足，删掉会更好。"
  },
  {
    "word":"守株待兔","pinyin":"shǒu zhū dài tù",
    "meaning":"比喻不主动努力，存在侥幸心理，希望得到意外的收获。",
    "source":"《韩非子·五蠹》",
    "example":"机会不会自己送上门来，我们不能守株待兔。"
  },
  {
    "word":"亡羊补牢","pinyin":"wáng yáng bǔ láo",
    "meaning":"羊丢失了再去修补羊圈，还不算晚。比喻出了问题以后想办法补救，可以防止继续受损失。",
    "source":"《战国策·楚策四》",
    "example":"虽然项目已经延期了，但亡羊补牢，我们现在抓紧还来得及。"
  },
  {
    "word":"掩耳盗铃","pinyin":"yǎn ěr dào líng",
    "meaning":"偷铃铛怕别人听见而捂住自己的耳朵。比喻自己欺骗自己，明明掩盖不住的事情偏要想法子掩盖。",
    "source":"《吕氏春秋·自知》",
    "example":"逃避问题就像掩耳盗铃，终究要面对现实的。"
  },
  {
    "word":"叶公好龙","pinyin":"yè gōng hào lóng",
    "meaning":"比喻口头上说爱好某事物，实际上并不真正爱好，甚至畏惧。",
    "source":"《新序·杂事五》",
    "example":"他整天说喜欢创业，可真有机会时却退缩了，真是叶公好龙。"
  },
  {
    "word":"刻舟求剑","pinyin":"kè zhōu qiú jiàn",
    "meaning":"比喻不懂事物已发展变化而仍静止地看问题。",
    "source":"《吕氏春秋·察今》",
    "example":"时代已经变了，我们不能刻舟求剑地看待问题。"
  },
  {
    "word":"愚公移山","pinyin":"yú gōng yí shān",
    "meaning":"比喻坚持不懈地改造自然和坚定不移地进行斗争。",
    "source":"《列子·汤问》",
    "example":"只要有愚公移山的精神，就没有克服不了的困难。"
  },
  {
    "word":"精卫填海","pinyin":"jīng wèi tián hǎi",
    "meaning":"比喻意志坚决，不畏艰难。",
    "source":"《山海经·北山经》",
    "example":"他们以精卫填海的精神，在荒漠中建起了绿洲。"
  },
  {
    "word":"狐假虎威","pinyin":"hú jiǎ hǔ wēi",
    "meaning":"比喻依仗别人的势力欺压人。",
    "source":"《战国策·楚策一》",
    "example":"他不过是狐假虎威，仗着老板的权势而已。"
  },
  {
    "word":"画龙点睛","pinyin":"huà lóng diǎn jīng",
    "meaning":"比喻在关键处用几句话点明实质，使内容更加生动有力。",
    "source":"《历代名画记》",
    "example":"最后那句话是画龙点睛之笔，让整篇文章都亮了起来。"
  },
  {
    "word":"对牛弹琴","pinyin":"duì niú tán qín",
    "meaning":"比喻对不讲道理的人讲道理，也用来讥讽说话不看对象。",
    "source":"《牟子理惑论》",
    "example":"我跟他说了半天专业理论，简直是对牛弹琴。"
  },
  {
    "word":"胸有成竹","pinyin":"xiōng yǒu chéng zhú",
    "meaning":"比喻在做事之前已经拿定主意，有完整的谋划和打算。",
    "source":"《文与可画筼筜谷偃竹记》",
    "example":"他对于这次演讲胸有成竹，发挥得非常出色。"
  },
  {
    "word":"望梅止渴","pinyin":"wàng méi zhǐ kě",
    "meaning":"比喻愿望无法实现，用空想安慰自己。",
    "source":"《世说新语·假谲》",
    "example":"画饼充饥、望梅止渴，最终解决不了实际问题。"
  },
  {
    "word":"一箭双雕","pinyin":"yī jiàn shuāng diāo",
    "meaning":"比喻做一件事达到两个目的。",
    "source":"《北史·长孙晟传》",
    "example":"这次出差既能拜访客户又能参加展会，真是一箭双雕。"
  },
  {
    "word":"一目十行","pinyin":"yī mù shí háng",
    "meaning":"形容看书速度快。",
    "source":"《梁书·简文帝纪》",
    "example":"他阅读速度惊人，能够一目十行。"
  },
  {
    "word":"一鸣惊人","pinyin":"yī míng jīng rén",
    "meaning":"比喻平时没有突出的表现，一下子做出惊人的成绩。",
    "source":"《史记·滑稽列传》",
    "example":"这个新人平时很低调，这次方案却一鸣惊人。"
  },
  {
    "word":"一诺千金","pinyin":"yī nuò qiān jīn",
    "meaning":"许下的一个诺言有千金的价值。比喻说话算数，极有信用。",
    "source":"《史记·季布栾布列传》",
    "example":"他向来一诺千金，答应的事一定会做到。"
  },
  {
    "word":"一丝不苟","pinyin":"yī sī bù gǒu",
    "meaning":"形容做事认真细致，一点儿不马虎。",
    "source":"《儒林外史》",
    "example":"王工程师做事一丝不苟，每一个细节都检查得很仔细。"
  },
  {
    "word":"三心二意","pinyin":"sān xīn èr yì",
    "meaning":"又想这样又想那样，犹豫不定。形容意志不坚定或用心不专一。",
    "source":"《救风尘》",
    "example":"学习要专心致志，不能三心二意。"
  },
  {
    "word":"半途而废","pinyin":"bàn tú ér fèi",
    "meaning":"做事未完成就停止了，指做事不能坚持到底。",
    "source":"《礼记·中庸》",
    "example":"无论学什么都要坚持下去，切不可半途而废。"
  },
  {
    "word":"百发百中","pinyin":"bǎi fā bǎi zhòng",
    "meaning":"形容射箭或射击非常准确，每次都命中目标。也比喻做事有充分把握。",
    "source":"《战国策·西周策》",
    "example":"他的投资眼光非常准，几乎百发百中。"
  },
  {
    "word":"百折不挠","pinyin":"bǎi zhé bù náo",
    "meaning":"无论受到多少挫折都不退缩，比喻意志坚强。",
    "source":"《太尉乔玄碑》",
    "example":"创业者需要百折不挠的精神才能成功。"
  },
  {
    "word":"别出心裁","pinyin":"bié chū xīn cái",
    "meaning":"独创一格，与众不同。",
    "source":"《水浒传》",
    "example":"她的设计方案别出心裁，让人眼前一亮。"
  },
  {
    "word":"不可思议","pinyin":"bù kě sī yì",
    "meaning":"无法想象，难以理解。",
    "source":"《维摩诘所说经》",
    "example":"这个结果太不可思议了，完全超出了我们的预期。"
  },
  {
    "word":"不劳而获","pinyin":"bù láo ér huò",
    "meaning":"自己不劳动却占有别人的劳动成果。",
    "source":"《孔子家语》",
    "example":"天下没有不劳而获的好事，一切都需要付出努力。"
  },
  {
    "word":"不学无术","pinyin":"bù xué wú shù",
    "meaning":"没有学问，没有本领。",
    "source":"《汉书·霍光传》",
    "example":"年轻人要多学习，不能做个不学无术的人。"
  },
  {
    "word":"乘风破浪","pinyin":"chéng fēng pò làng",
    "meaning":"船只乘着风势破浪前进。比喻不畏艰险，奋勇前进。",
    "source":"《宋书·宗悫传》",
    "example":"祝愿你们在新的征程上乘风破浪，勇往直前。"
  },
  {
    "word":"持之以恒","pinyin":"chí zhī yǐ héng",
    "meaning":"长久坚持下去。",
    "source":"《家诫要言》",
    "example":"学习外语需要持之以恒，每天坚持练习。"
  },
  {
    "word":"出类拔萃","pinyin":"chū lèi bá cuì",
    "meaning":"超出同类之上。多指人的品德才能。",
    "source":"《孟子·公孙丑上》",
    "example":"他在音乐方面的天赋出类拔萃，令人赞叹。"
  },
  {
    "word":"大器晚成","pinyin":"dà qì wǎn chéng",
    "meaning":"指能担当重任的人物要经过长期的锻炼，所以成就较晚。",
    "source":"《老子》",
    "example":"不要着急，大器晚成，你的努力终会有回报的。"
  },
  {
    "word":"大公无私","pinyin":"dà gōng wú sī",
    "meaning":"指办事公正，没有私心。",
    "source":"《管子·形势解》",
    "example":"作为领导，必须大公无私才能服众。"
  },
  {
    "word":"得意忘形","pinyin":"dé yì wàng xíng",
    "meaning":"形容高兴得失去了常态。",
    "source":"《晋书·阮籍传》",
    "example":"取得好成绩也不要得意忘形，要保持谦虚。"
  },
  {
    "word":"得心应手","pinyin":"dé xīn yìng shǒu",
    "meaning":"心里怎么想，手就能怎么做。形容运用自如。",
    "source":"《庄子·天道》",
    "example":"经过多年的练习，他对这门技艺已经到了得心应手的程度。"
  },
  {
    "word":"独当一面","pinyin":"dú dāng yī miàn",
    "meaning":"单独负责一个方面的工作。",
    "source":"《史记·留侯世家》",
    "example":"他已经能独当一面了，完全可以信任。"
  },
  {
    "word":"废寝忘食","pinyin":"fèi qǐn wàng shí",
    "meaning":"顾不得睡觉，忘记了吃饭。形容专心努力。",
    "source":"《列子·开篇》",
    "example":"为了完成项目，他废寝忘食地工作了好几天。"
  },
  {
    "word":"分秒必争","pinyin":"fēn miǎo bì zhēng",
    "meaning":"一分一秒也一定要争取。形容抓紧时间。",
    "source":"《晋书·陶侃传》",
    "example":"考前最后一周，同学们都分秒必争地复习。"
  },
  {
    "word":"风吹草动","pinyin":"fēng chuī cǎo dòng",
    "meaning":"比喻微小的变动。",
    "source":"《敦煌变文集》",
    "example":"市场上任何风吹草动都会影响股价。"
  },
  {
    "word":"高瞻远瞩","pinyin":"gāo zhān yuǎn zhǔ",
    "meaning":"站得高，看得远。比喻眼光远大。",
    "source":"《论衡·别通篇》",
    "example":"领导层高瞻远瞩的决策让公司抓住了市场先机。"
  },
  {
    "word":"各抒己见","pinyin":"gè shū jǐ jiàn",
    "meaning":"各人充分发表自己的意见。",
    "source":"《与王复先书》",
    "example":"会议上大家各抒己见，讨论得非常热烈。"
  },
  {
    "word":"刮目相看","pinyin":"guā mù xiāng kàn",
    "meaning":"指别人已有进步，不能再用老眼光去看他。",
    "source":"《三国志·吴书·吕蒙传》",
    "example":"他这段时间的进步让人刮目相看。"
  },
  {
    "word":"光明磊落","pinyin":"guāng míng lěi luò",
    "meaning":"形容心地光明，胸怀坦白。",
    "source":"《读通鉴论·唐德宗》",
    "example":"做人要光明磊落，坦坦荡荡。"
  },
  {
    "word":"鹤立鸡群","pinyin":"hè lì jī qún",
    "meaning":"比喻一个人的仪表或才能在周围一群人里显得很突出。",
    "source":"《世说新语·容止》",
    "example":"他在人群中鹤立鸡群，一眼就能认出来。"
  },
  {
    "word":"后来居上","pinyin":"hòu lái jū shàng",
    "meaning":"后来的超过先前的。",
    "source":"《史记·汲郑列传》",
    "example":"这家年轻的创业公司后来居上，超越了行业老牌企业。"
  },
  {
    "word":"集思广益","pinyin":"jí sī guǎng yì",
    "meaning":"集中众人的智慧，广泛吸收有益的意见。",
    "source":"《与徐穆公书》",
    "example":"我们集思广益，一定能找到最好的解决方案。"
  },
  {
    "word":"坚持不懈","pinyin":"jiān chí bù xiè",
    "meaning":"坚持到底，毫不松懈。",
    "source":"《清史稿·刘体重传》",
    "example":"他坚持不懈地训练，最终成为了冠军。"
  },
  {
    "word":"见义勇为","pinyin":"jiàn yì yǒng wéi",
    "meaning":"看到正义的事，就勇敢地去做。",
    "source":"《论语·为政》",
    "example":"他见义勇为的事迹感动了很多人。"
  },
  {
    "word":"精益求精","pinyin":"jīng yì qiú jīng",
    "meaning":"已经很好了，还要求更好。",
    "source":"《论语·学而》",
    "example":"工匠精神就是精益求精，追求极致。"
  },
  {
    "word":"举一反三","pinyin":"jǔ yī fǎn sān",
    "meaning":"从一件事情类推而知道其他许多事情。",
    "source":"《论语·述而》",
    "example":"学习要善于举一反三，不能死记硬背。"
  },
  {
    "word":"开卷有益","pinyin":"kāi juàn yǒu yì",
    "meaning":"打开书本阅读，总会有益处。勉励人们勤奋好学。",
    "source":"《渑水燕谈录·文儒》",
    "example":"不管多忙，每天都要坚持读书，开卷有益嘛。"
  },
  {
    "word":"口若悬河","pinyin":"kǒu ruò xuán hé",
    "meaning":"形容能言善辩，说话滔滔不绝。",
    "source":"《世说新语·赏誉》",
    "example":"他在台上口若悬河，台下的观众听得如痴如醉。"
  },
  {
    "word":"苦尽甘来","pinyin":"kǔ jìn gān lái",
    "meaning":"艰难的日子过完了，美好的日子来到了。",
    "source":"《西厢记》",
    "example":"熬过了创业最难的阶段，终于苦尽甘来了。"
  },
  {
    "word":"理直气壮","pinyin":"lǐ zhí qì zhuàng",
    "meaning":"理由充分，说话气势就壮。",
    "source":"《古今小说》",
    "example":"他占理就理直气壮，丝毫不退让。"
  },
  {
    "word":"两全其美","pinyin":"liǎng quán qí měi",
    "meaning":"指做一件事顾全到双方，使两方面都得到好处。",
    "source":"《醒世恒言》",
    "example":"远程工作既节省通勤时间又提高效率，真是两全其美。"
  },
  {
    "word":"马到成功","pinyin":"mǎ dào chéng gōng",
    "meaning":"形容事情顺利，一开始就取得成功。",
    "source":"《楚昭公》",
    "example":"祝你们新项目马到成功！"
  },
  {
    "word":"满载而归","pinyin":"mǎn zài ér guī",
    "meaning":"装得满满地回来。形容收获很大。",
    "source":"《青琐高议》",
    "example":"这次学习交流，大家满载而归。"
  },
  {
    "word":"美中不足","pinyin":"měi zhōng bù zú",
    "meaning":"大体很好，但还有不足之处。",
    "source":"《初刻拍案惊奇》",
    "example":"这次活动很成功，美中不足的是天气不太好。"
  },
  {
    "word":"名列前茅","pinyin":"míng liè qián máo",
    "meaning":"比喻名次列在前面。",
    "source":"《左传·宣公十二年》",
    "example":"她的成绩在年级中一直名列前茅。"
  },
  {
    "word":"默默无闻","pinyin":"mò mò wú wén",
    "meaning":"指无声无息，无人知晓。",
    "source":"《晋书·祖纳传》",
    "example":"许多科学家默默无闻地奉献了一生。"
  },
  {
    "word":"目中无人","pinyin":"mù zhōng wú rén",
    "meaning":"眼里没有别人。形容骄傲自大，看不起人。",
    "source":"《三国演义》",
    "example":"他有点成绩就目中无人了，这样很不好。"
  },
  {
    "word":"平易近人","pinyin":"píng yì jìn rén",
    "meaning":"态度谦逊和蔼，使人容易接近。也形容文字浅显易懂。",
    "source":"《史记·鲁周公世家》",
    "example":"这位教授虽然学术成就很高，但非常平易近人。"
  },
  {
    "word":"破釜沉舟","pinyin":"pò fǔ chén zhōu",
    "meaning":"比喻下决心不顾一切地干到底。",
    "source":"《史记·项羽本纪》",
    "example":"这次我们破釜沉舟，一定要把项目做好。"
  },
  {
    "word":"千钧一发","pinyin":"qiān jūn yī fà",
    "meaning":"比喻情况万分危急。",
    "source":"《汉书·枚乘传》",
    "example":"在千钧一发的时刻，消防员冲进火场救出了孩子。"
  },
  {
    "word":"前车之鉴","pinyin":"qián chē zhī jiàn",
    "meaning":"前面车子翻倒的教训。比喻先前的失败，可以作为以后的教训。",
    "source":"《荀子·成相》",
    "example":"用人家的失败作为前车之鉴，是我们少走弯路的捷径。"
  },
  {
    "word":"全力以赴","pinyin":"quán lì yǐ fù",
    "meaning":"把全部力量都投入进去。",
    "source":"《清史稿》",
    "example":"既然选择了这个方向，我们就全力以赴去做好。"
  },
  {
    "word":"日积月累","pinyin":"rì jī yuè lěi",
    "meaning":"一天一天地、一月一月地不断积累。",
    "source":"《宋史·乔行简传》",
    "example":"词汇量是靠日积月累慢慢增加的。"
  },
  {
    "word":"如愿以偿","pinyin":"rú yuàn yǐ cháng",
    "meaning":"按所希望的那样得到满足。指愿望实现。",
    "source":"《二十年目睹之怪现状》",
    "example":"他终于如愿以偿考上了理想的大学。"
  },
  {
    "word":"三顾茅庐","pinyin":"sān gù máo lú",
    "meaning":"比喻真心诚意地一再邀请。",
    "source":"《三国志·蜀书·诸葛亮传》",
    "example":"公司老总三顾茅庐才请到他加盟。"
  },
  {
    "word":"深入浅出","pinyin":"shēn rù qiǎn chū",
    "meaning":"用浅显易懂的话把深刻的道理表达出来。",
    "source":"《湖楼笔谈》",
    "example":"这个老师讲课深入浅出，学生都很喜欢。"
  },
  {
    "word":"事半功倍","pinyin":"shì bàn gōng bèi",
    "meaning":"花一半的力气，收到成倍的效果。",
    "source":"《孟子·公孙丑上》",
    "example":"用对方法可以事半功倍，省时又省力。"
  },
  {
    "word":"随机应变","pinyin":"suí jī yìng biàn",
    "meaning":"随着情况的变化灵活机动地应付。",
    "source":"《旧唐书·郭孝恪传》",
    "example":"谈判桌上要会随机应变，不能太死板。"
  },
  {
    "word":"脱颖而出","pinyin":"tuō yǐng ér chū",
    "meaning":"比喻本领全部显露出来。",
    "source":"《史记·平原君虞卿列传》",
    "example":"在众多应聘者中，她脱颖而出获得了这个职位。"
  },
  {
    "word":"唯利是图","pinyin":"wéi lì shì tú",
    "meaning":"只贪图利益，不顾及其他。",
    "source":"《左传·成公十三年》",
    "example":"企业经营不能唯利是图，还要承担社会责任。"
  },
  {
    "word":"未雨绸缪","pinyin":"wèi yǔ chóu móu",
    "meaning":"趁着天没下雨，先修缮房屋门窗。比喻事先做好准备工作。",
    "source":"《诗经·豳风》",
    "example":"企业要做好风险管控，未雨绸缪才能防患于未然。"
  },
  {
    "word":"闻鸡起舞","pinyin":"wén jī qǐ wǔ",
    "meaning":"听到鸡叫就起来舞剑。比喻有志报国的人及时奋起。",
    "source":"《晋书·祖逖传》",
    "example":"他每天闻鸡起舞，坚持锻炼身体。"
  },
  {
    "word":"卧薪尝胆","pinyin":"wò xīn cháng dǎn",
    "meaning":"形容一个人忍辱负重，发愤图强。",
    "source":"《史记·越王勾践世家》",
    "example":"他卧薪尝胆三年，终于考上了研究生。"
  },
  {
    "word":"小心翼翼","pinyin":"xiǎo xīn yì yì",
    "meaning":"形容谨慎小心，丝毫不敢疏忽。",
    "source":"《诗经·大雅》",
    "example":"她小心翼翼地捧着那件珍贵的瓷器。"
  },
  {
    "word":"心旷神怡","pinyin":"xīn kuàng shén yí",
    "meaning":"心情舒畅，精神愉快。",
    "source":"《岳阳楼记》",
    "example":"站在山顶，微风拂面，令人心旷神怡。"
  },
  {
    "word":"悬梁刺股","pinyin":"xuán liáng cì gǔ",
    "meaning":"形容刻苦学习。",
    "source":"《战国策·秦策一》",
    "example":"古人悬梁刺股的学习精神值得我们敬佩。"
  },
  {
    "word":"言简意赅","pinyin":"yán jiǎn yì gāi",
    "meaning":"话不多，但意思都有了。形容说话写文章简明扼要。",
    "source":"《文心雕龙》",
    "example":"他的发言言简意赅，每个人都能听懂。"
  },
  {
    "word":"一败涂地","pinyin":"yī bài tú dì",
    "meaning":"形容失败到了不可收拾的地步。",
    "source":"《史记·高祖本纪》",
    "example":"这场比赛中，卫冕冠军竟然一败涂地。"
  },
  {
    "word":"一帆风顺","pinyin":"yī fān fēng shùn",
    "meaning":"比喻非常顺利，没有任何阻碍。",
    "source":"《送崔爽之湖南》",
    "example":"祝你在新的工作岗位上万事如意，一帆风顺。"
  },
  {
    "word":"一举两得","pinyin":"yī jǔ liǎng dé",
    "meaning":"做一件事得到两方面的好处。",
    "source":"《东观汉记·耿弇传》",
    "example":"走路上下班既能省钱又能锻炼身体，一举两得。"
  },
  {
    "word":"一马当先","pinyin":"yī mǎ dāng xiān",
    "meaning":"形容领先。也比喻工作走在群众前面，积极带头。",
    "source":"《水浒传》",
    "example":"在技术革新中，他总是一马当先。"
  },
  {
    "word":"以身作则","pinyin":"yǐ shēn zuò zé",
    "meaning":"以自己的行动做出榜样。",
    "source":"《论语·子路》",
    "example":"领导要以身作则，才能带领好团队。"
  },
  {
    "word":"异想天开","pinyin":"yì xiǎng tiān kāi",
    "meaning":"比喻荒唐离奇，想象着暂时无法实现的事。",
    "source":"《二十年目睹之怪现状》",
    "example":"不要把创新当成异想天开，每一个伟大的发明都始于大胆的想象。"
  },
  {
    "word":"引人入胜","pinyin":"yǐn rén rù shèng",
    "meaning":"吸引人进入美妙的境界。多指风景或文艺作品非常吸引人。",
    "source":"《世说新语·任诞》",
    "example":"这部小说的情节引人入胜，我一口气读完了。"
  },
  {
    "word":"勇往直前","pinyin":"yǒng wǎng zhí qián",
    "meaning":"勇敢地一直向前进。",
    "source":"《朱子全书》",
    "example":"不管遇到什么困难，我们都会勇往直前。"
  },
  {
    "word":"有口皆碑","pinyin":"yǒu kǒu jiē bēi",
    "meaning":"所有人的嘴都是活的纪念碑。比喻人人称赞。",
    "source":"《五灯会元》",
    "example":"这家餐厅的服务和品质有口皆碑。"
  },
  {
    "word":"再接再厉","pinyin":"zài jiē zài lì",
    "meaning":"比喻继续努力，再加一把劲。",
    "source":"《斗鸡联句》",
    "example":"取得成绩后不要骄傲，要再接再厉。"
  },
  {
    "word":"崭露头角","pinyin":"zhǎn lù tóu jiǎo",
    "meaning":"比喻突出地显露出才能和本领。",
    "source":"《与王敏仲书》",
    "example":"这位年轻的设计师在时装周上崭露头角。"
  },
  {
    "word":"纸上谈兵","pinyin":"zhǐ shàng tán bīng",
    "meaning":"比喻空谈理论，不能解决实际问题。",
    "source":"《史记·廉颇蔺相如列传》",
    "example":"计划再好也不能纸上谈兵，要付诸实践。"
  },
  {
    "word":"专心致志","pinyin":"zhuān xīn zhì zhì",
    "meaning":"把心思全放在上面。形容一心一意，聚精会神。",
    "source":"《孟子·告子上》",
    "example":"他专心致志地做着实验，连饭都忘了吃。"
  },
  {
    "word":"自相矛盾","pinyin":"zì xiāng máo dùn",
    "meaning":"比喻自己说话做事前后抵触。",
    "source":"《韩非子·难一》",
    "example":"你的说法前后不一致，自相矛盾了。"
  },
  {
    "word":"足智多谋","pinyin":"zú zhì duō móu",
    "meaning":"富有智慧，善于谋划。",
    "source":"《史记·货殖列传》",
    "example":"军师足智多谋，每次都能想出奇妙的策略。"
  },
  {
    "word":"坐井观天","pinyin":"zuò jǐng guān tiān",
    "meaning":"比喻眼界小，见识少。",
    "source":"《原道》",
    "example":"多出去看看世界，不要坐井观天。"
  },
  {
    "word":"爱不释手","pinyin":"ài bù shì shǒu",
    "meaning":"喜爱得舍不得放手。",
    "source":"《文明小史》",
    "example":"这本小说太精彩了，让人爱不释手。"
  },
  {
    "word":"安步当车","pinyin":"ān bù dàng chē",
    "meaning":"以从容的步行代替乘车。",
    "source":"《战国策·齐策四》",
    "example":"他每天安步当车，走路上班，既省钱又健康。"
  },
  {
    "word":"安然无恙","pinyin":"ān rán wú yàng",
    "meaning":"原指人平安没有疾病。现泛指事物平安未遭损害。",
    "source":"《战国策·齐策四》",
    "example":"经过这么大的风雨，大家都安然无恙，真是万幸。"
  },
  {
    "word":"安之若素","pinyin":"ān zhī ruò sù",
    "meaning":"安然相处，和往常一样，不觉得有什么不合适。",
    "source":"《与欧阳仲纯书》",
    "example":"面对困境，他安之若素，依然保持乐观的心态。"
  },
  {
    "word":"按部就班","pinyin":"àn bù jiù bān",
    "meaning":"按照一定的步骤、顺序进行。也指按老规矩办事，缺乏创新精神。",
    "source":"《文赋》",
    "example":"我们按部就班地完成每一个环节，确保项目的顺利推进。"
  },
  {
    "word":"百感交集","pinyin":"bǎi gǎn jiāo jí",
    "meaning":"各种各样的感触交织在一起。",
    "source":"《世说新语·言语》",
    "example":"站在母校的操场上，他心中百感交集。"
  },
  {
    "word":"班门弄斧","pinyin":"bān mén nòng fǔ",
    "meaning":"在鲁班门前舞弄斧子。比喻在行家面前卖弄本领，不自量力。",
    "source":"《王氏伯仲唱和诗序》",
    "example":"在各位专家面前，我不敢班门弄斧。"
  },
  {
    "word":"杯弓蛇影","pinyin":"bēi gōng shé yǐng",
    "meaning":"比喻疑神疑鬼，妄自惊慌。",
    "source":"《晋书·乐广传》",
    "example":"事情并没有那么严重，你纯粹是杯弓蛇影。"
  },
  {
    "word":"标新立异","pinyin":"biāo xīn lì yì",
    "meaning":"提出新奇的主张，显示与众不同。",
    "source":"《世说新语·文学》",
    "example":"设计中不能一味标新立异，还要考虑实用性。"
  },
  {
    "word":"别具一格","pinyin":"bié jù yī gé",
    "meaning":"另有一种独特的风格。",
    "source":"《与施愚山书》",
    "example":"这位画家的作品别具一格，很有辨识度。"
  },
  {
    "word":"博览群书","pinyin":"bó lǎn qún shū",
    "meaning":"广泛地阅读各种书籍。",
    "source":"《周书·庾信传》",
    "example":"他从小博览群书，因而知识面非常宽广。"
  },
  {
    "word":"不耻下问","pinyin":"bù chǐ xià wèn",
    "meaning":"不以向地位比自己低、知识比自己少的人请教为可耻。",
    "source":"《论语·公冶长》",
    "example":"做学问要有不耻下问的精神。"
  },
  {
    "word":"不拘一格","pinyin":"bù jū yī gé",
    "meaning":"不局限于一种规格或一个格局。",
    "source":"《己亥杂诗》",
    "example":"选才应该不拘一格，注重实际能力而非学历。"
  },
  {
    "word":"不可救药","pinyin":"bù kě jiù yào",
    "meaning":"病已重到无法用药医治的程度。比喻人或事物坏到无法挽救的地步。",
    "source":"《诗经·大雅》",
    "example":"这个项目的管理已经混乱到不可救药的程度了。"
  },
  {
    "word":"不落窠臼","pinyin":"bù luò kē jiù",
    "meaning":"比喻有独创风格，不落旧套。",
    "source":"《瓯北诗话》",
    "example":"这部电影的叙事手法不落窠臼，令人耳目一新。"
  },
  {
    "word":"不谋而合","pinyin":"bù móu ér hé",
    "meaning":"没有事先商量而彼此见解或行动完全一致。",
    "source":"《三国志·魏书·陈群传》",
    "example":"我们的想法不谋而合，真是英雄所见略同。"
  },
  {
    "word":"不翼而飞","pinyin":"bù yì ér fēi",
    "meaning":"没有翅膀却飞走了。比喻物品忽然丢失。也比喻事情传播得很迅速。",
    "source":"《管子·戒》",
    "example":"桌上的文件怎么不翼而飞了？"
  },
  {
    "word":"不约而同","pinyin":"bù yuē ér tóng",
    "meaning":"没有事先商量而彼此一致。",
    "source":"《史记·平津侯主父列传》",
    "example":"大家不约而同地选择了这个方案。"
  },
  {
    "word":"沧海桑田","pinyin":"cāng hǎi sāng tián",
    "meaning":"大海变成桑田，桑田变成大海。比喻世事变化很大。",
    "source":"《神仙传·麻姑》",
    "example":"几十年过去了，家乡已是沧海桑田，旧貌换新颜。"
  },
  {
    "word":"才华横溢","pinyin":"cái huá héng yì",
    "meaning":"很有才华，多指文学艺术方面。",
    "source":"《饮冰室诗话》",
    "example":"这位年轻的诗人才华横溢，作品令人惊艳。"
  },
  {
    "word":"藏龙卧虎","pinyin":"cáng lóng wò hǔ",
    "meaning":"指隐藏着未被发现的人才，也指深藏不露的人才。",
    "source":"《同会河阳公新造山池聊得寓目》",
    "example":"这家小公司真是藏龙卧虎，人才济济。"
  },
  {
    "word":"差强人意","pinyin":"chā qiáng rén yì",
    "meaning":"大体上还能使人满意。",
    "source":"《后汉书·吴汉传》",
    "example":"虽然还有改进空间，但这个结果也算差强人意了。"
  },
  {
    "word":"痴人说梦","pinyin":"chī rén shuō mèng",
    "meaning":"比喻凭荒唐的想象胡言乱语。",
    "source":"《冷斋夜话》",
    "example":"想在三天内完成这个项目？简直是痴人说梦。"
  },
  {
    "word":"叱咤风云","pinyin":"chì zhà fēng yún",
    "meaning":"一声怒喝就使风云变色。形容威力极大。",
    "source":"《为徐敬业讨武曌檄》",
    "example":"他曾是商界叱咤风云的人物。"
  },
  {
    "word":"出神入化","pinyin":"chū shén rù huà",
    "meaning":"形容技艺达到了绝妙的境界。",
    "source":"《西厢记》",
    "example":"他的钢琴演奏出神入化，听众都陶醉了。"
  },
  {
    "word":"触类旁通","pinyin":"chù lèi páng tōng",
    "meaning":"掌握了某一事物的知识或规律，进而推知同类事物的知识或规律。",
    "source":"《周易·系辞上》",
    "example":"掌握了学习规律后，就能触类旁通，事半功倍。"
  },
  {
    "word":"唇亡齿寒","pinyin":"chún wáng chǐ hán",
    "meaning":"嘴唇没有了，牙齿就会感到寒冷。比喻利害密切相关。",
    "source":"《左传·僖公五年》",
    "example":"上下游企业唇亡齿寒，需要互相扶持。"
  },
  {
    "word":"从容不迫","pinyin":"cóng róng bù pò",
    "meaning":"不慌不忙，沉着镇定。",
    "source":"《庄子·秋水》",
    "example":"面对记者提问，他从容不迫，回答得滴水不漏。"
  },
  {
    "word":"大智若愚","pinyin":"dà zhì ruò yú",
    "meaning":"真正有才智的人表面上像愚笨的。形容大智慧者不露锋芒。",
    "source":"《老子》",
    "example":"他平时不爱说话，其实是真正的高手，大智若愚。"
  },
  {
    "word":"当仁不让","pinyin":"dāng rén bù ràng",
    "meaning":"原指以仁为任，无所谦让。后指遇到应该做的事就积极主动去做，不推让。",
    "source":"《论语·卫灵公》",
    "example":"在紧急关头，他当仁不让地站了出来。"
  },
  {
    "word":"道听途说","pinyin":"dào tīng tú shuō",
    "meaning":"路上听来的、路上传播的话。泛指没有根据的传闻。",
    "source":"《论语·阳货》",
    "example":"这些消息都是道听途说，不能轻信。"
  },
  {
    "word":"顶天立地","pinyin":"dǐng tiān lì dì",
    "meaning":"头顶云天，脚踏大地。形容形象高大，气概豪迈。",
    "source":"《五灯会元》",
    "example":"他是个顶天立地的男子汉，言出必行。"
  },
  {
    "word":"独树一帜","pinyin":"dú shù yī zhì",
    "meaning":"比喻独特新奇，自成一家。",
    "source":"《随园诗话》",
    "example":"这个品牌在设计上独树一帜，与市场主流完全不同。"
  },
  {
    "word":"耳濡目染","pinyin":"ěr rú mù rǎn",
    "meaning":"耳朵经常听到，眼睛经常看到，不知不觉地受到影响。",
    "source":"《房公墓碣铭》",
    "example":"他生长在音乐世家，耳濡目染，从小就会弹钢琴。"
  },
  {
    "word":"发愤图强","pinyin":"fā fèn tú qiáng",
    "meaning":"下定决心，努力谋求强盛。",
    "source":"《人民日报》",
    "example":"落后就要发愤图强，不能一味抱怨。"
  },
  {
    "word":"翻天覆地","pinyin":"fān tiān fù dì",
    "meaning":"形容变化巨大而彻底。",
    "source":"《红楼梦》",
    "example":"改革开放以来，中国发生了翻天覆地的变化。"
  },
  {
    "word":"飞黄腾达","pinyin":"fēi huáng téng dá",
    "meaning":"比喻地位升得很快。",
    "source":"《符读书城南》",
    "example":"他在公司里飞黄腾达，短短几年就当上了总监。"
  },
  {
    "word":"风吹雨打","pinyin":"fēng chuī yǔ dǎ",
    "meaning":"原指花木遭受风雨摧残。比喻恶势力对弱小者的迫害。也比喻严峻的考验。",
    "source":"《浯溪中兴颂诗和张文潜》",
    "example":"这座古庙经历了千年的风吹雨打，依然屹立不倒。"
  },
  {
    "word":"风雨同舟","pinyin":"fēng yǔ tóng zhōu",
    "meaning":"在风雨中同乘一条船。比喻共同经历患难。",
    "source":"《孙子·九地》",
    "example":"创业路上我们风雨同舟，一起走过了最艰难的岁月。"
  },
  {
    "word":"赴汤蹈火","pinyin":"fù tāng dǎo huǒ",
    "meaning":"沸水敢蹚，烈火敢踏。比喻不避艰险，奋勇向前。",
    "source":"《荀子·议兵》",
    "example":"为了捍卫正义，他们赴汤蹈火也在所不辞。"
  },
  {
    "word":"根深蒂固","pinyin":"gēn shēn dì gù",
    "meaning":"比喻基础深厚，不容易动摇。",
    "source":"《老子》",
    "example":"这种传统观念在人们心中根深蒂固，一时难以改变。"
  },
  {
    "word":"功亏一篑","pinyin":"gōng kuī yī kuì",
    "meaning":"比喻做事情只差最后一步，没能完成。",
    "source":"《尚书·旅獒》",
    "example":"坚持了这么久，不能功亏一篑，再加把劲。"
  },
  {
    "word":"含辛茹苦","pinyin":"hán xīn rú kǔ",
    "meaning":"形容忍受辛苦或吃尽苦头。",
    "source":"《儿女英雄传》",
    "example":"父母含辛茹苦把我们养大，我们要懂得感恩。"
  },
  {
    "word":"和风细雨","pinyin":"hé fēng xì yǔ",
    "meaning":"比喻方式和缓，不粗暴。",
    "source":"《与吕伯恭书》",
    "example":"教育孩子要用和风细雨的方式，不能一味批评。"
  },
  {
    "word":"画饼充饥","pinyin":"huà bǐng chōng jī",
    "meaning":"画个饼来解除饥饿。比喻用空想来安慰自己。",
    "source":"《三国志·魏书·卢毓传》",
    "example":"光说不做等于画饼充饥，毫无意义。"
  },
  {
    "word":"家喻户晓","pinyin":"jiā yù hù xiǎo",
    "meaning":"家家户户都知道。形容人所共知。",
    "source":"《汉书·刘辅传》",
    "example":"这个品牌已经家喻户晓，成为了行业标杆。"
  },
  {
    "word":"坚持不懈","pinyin":"jiān chí bù xiè",
    "meaning":"坚持到底，一点不松懈。",
    "source":"《清史稿》",
    "example":"只要坚持不懈地努力，就一定会有收获。"
  },
  {
    "word":"脚踏实地","pinyin":"jiǎo tà shí dì",
    "meaning":"比喻做事踏实、认真。",
    "source":"《邵氏闻见录》",
    "example":"与其好高骛远，不如脚踏实地做好眼前的事。"
  },
  {
    "word":"竭尽全力","pinyin":"jié jìn quán lì",
    "meaning":"用尽全部的力量。",
    "source":"《宋书·宗越传》",
    "example":"他竭尽全力才赶上了最后一班车。"
  },
  {
    "word":"津津有味","pinyin":"jīn jīn yǒu wèi",
    "meaning":"指吃得很有味道或谈得很有兴趣。",
    "source":"《洞箫赋》",
    "example":"他津津有味地读着那本武侠小说。"
  },
  {
    "word":"锦上添花","pinyin":"jǐn shàng tiān huā",
    "meaning":"在锦上再绣花。比喻好上加好，美上添美。",
    "source":"《王临川集》",
    "example":"你的参与为这次活动锦上添花。"
  },
  {
    "word":"井井有条","pinyin":"jǐng jǐng yǒu tiáo",
    "meaning":"形容条理分明，整齐有序。",
    "source":"《荀子·儒效》",
    "example":"她把账目整理得井井有条。"
  },
  {
    "word":"居安思危","pinyin":"jū ān sī wēi",
    "meaning":"处在安乐的环境中，要想到可能有的危险。",
    "source":"《左传·襄公十一年》",
    "example":"企业经营要居安思危，时刻保持危机感。"
  },
  {
    "word":"刻骨铭心","pinyin":"kè gǔ míng xīn",
    "meaning":"铭刻在心灵深处。形容记忆深刻，永远不忘。",
    "source":"《上安州李长史书》",
    "example":"那次旅行给我留下了刻骨铭心的记忆。"
  },
  {
    "word":"空中楼阁","pinyin":"kōng zhōng lóu gé",
    "meaning":"悬在半空中的阁楼。比喻虚幻的事物或脱离实际的空想。",
    "source":"《朱子语类》",
    "example":"没有调研基础的计划都是空中楼阁。"
  },
  {
    "word":"夸夸其谈","pinyin":"kuā kuā qí tán",
    "meaning":"形容说话浮夸不切实际。",
    "source":"《儒林外史》",
    "example":"与其夸夸其谈，不如踏踏实实做事。"
  },
  {
    "word":"滥竽充数","pinyin":"làn yú chōng shù",
    "meaning":"比喻无本领的冒充有本领的，次货冒充好货。",
    "source":"《韩非子·内储说上》",
    "example":"我能力有限，来这里只是滥竽充数罢了。"
  },
  {
    "word":"老马识途","pinyin":"lǎo mǎ shí tú",
    "meaning":"老马认识路。比喻有经验的人对情况熟悉，能起引导作用。",
    "source":"《韩非子·说林上》",
    "example":"有你这匹老马识途，我们在新市场就不怕迷路了。"
  },
  {
    "word":"了如指掌","pinyin":"liǎo rú zhǐ zhǎng",
    "meaning":"形容对事物了解得非常清楚，像把东西放在手掌里给人家看一样。",
    "source":"《论语·八佾》",
    "example":"他对公司的业务了如指掌，每个环节都一清二楚。"
  },
  {
    "word":"龙飞凤舞","pinyin":"lóng fēi fèng wǔ",
    "meaning":"原形容山势的蜿蜒雄壮，后也形容书法笔势有力，灵活舒展。",
    "source":"《东京赋》",
    "example":"他的书法龙飞凤舞，气势非凡。"
  },
  {
    "word":"络绎不绝","pinyin":"luò yì bù jué",
    "meaning":"形容行人车马来来往往，接连不断。",
    "source":"《后汉书·南匈奴传》",
    "example":"这家网红店门口排队的人络绎不绝。"
  },
  {
    "word":"马不停蹄","pinyin":"mǎ bù tíng tí",
    "meaning":"比喻不停歇地向前走。",
    "source":"《丽春堂》",
    "example":"他刚出差回来就马不停蹄地赶去公司开会。"
  },
  {
    "word":"满腹经纶","pinyin":"mǎn fù jīng lún",
    "meaning":"形容人极有才干和智谋。",
    "source":"《周易·屯》",
    "example":"这位老教授满腹经纶，听他一席话胜读十年书。"
  },
  {
    "word":"门庭若市","pinyin":"mén tíng ruò shì",
    "meaning":"门前和院子里人很多，像市场一样。形容来的人很多，非常热闹。",
    "source":"《战国策·齐策一》",
    "example":"他的餐厅开业以来，每天门庭若市。"
  },
  {
    "word":"妙手回春","pinyin":"miào shǒu huí chūn",
    "meaning":"指医生医术高明。",
    "source":"《海上花列传》",
    "example":"多亏了医生妙手回春，我爷爷的病很快就好了。"
  },
  {
    "word":"名正言顺","pinyin":"míng zhèng yán shùn",
    "meaning":"名义正当，道理也说得通。",
    "source":"《论语·子路》",
    "example":"他是经过选举产生的领导，名正言顺。"
  },
  {
    "word":"明察秋毫","pinyin":"míng chá qiū háo",
    "meaning":"形容人目光敏锐，任何细小的事物都能看得很清楚。",
    "source":"《孟子·梁惠王上》",
    "example":"侦探明察秋毫，发现了案发现场的关键线索。"
  },
  {
    "word":"墨守成规","pinyin":"mò shǒu chéng guī",
    "meaning":"指思想保守，守着老规矩不肯改变。",
    "source":"《战国策·齐策六》",
    "example":"在科技行业，墨守成规就意味着被淘汰。"
  },
  {
    "word":"目不暇接","pinyin":"mù bù xiá jiē",
    "meaning":"指东西多，眼睛都看不过来。",
    "source":"《世说新语·言语》",
    "example":"展会上的新产品让人目不暇接。"
  },
  {
    "word":"南辕北辙","pinyin":"nán yuán běi zhé",
    "meaning":"想往南而车子却向北行。比喻行动与目的正好相反。",
    "source":"《战国策·魏策四》",
    "example":"你的方法和目标南辕北辙，怎么可能成功？"
  },
  {
    "word":"弄巧成拙","pinyin":"nòng qiǎo chéng zhuō",
    "meaning":"本想耍弄聪明，结果做了蠢事。",
    "source":"《五灯会元》",
    "example":"他想耍个小聪明，结果弄巧成拙，反而露馅了。"
  },
  {
    "word":"抛砖引玉","pinyin":"pāo zhuān yǐn yù",
    "meaning":"抛出砖头，引来白玉。比喻用自己不成熟的意见或作品引出别人更好的意见或好作品。",
    "source":"《景德传灯录》",
    "example":"我先说一点粗浅的看法，算是抛砖引玉。"
  },
  {
    "word":"鹏程万里","pinyin":"péng chéng wàn lǐ",
    "meaning":"比喻前程远大。",
    "source":"《庄子·逍遥游》",
    "example":"祝各位毕业生鹏程万里，前途无量。"
  },
  {
    "word":"披荆斩棘","pinyin":"pī jīng zhǎn jí",
    "meaning":"劈开丛生多刺的野生植物。比喻在创业过程中或前进道路上清除障碍，克服重重困难。",
    "source":"《后汉书·冯异传》",
    "example":"创业者们披荆斩棘才走到了今天。"
  },
  {
    "word":"萍水相逢","pinyin":"píng shuǐ xiāng féng",
    "meaning":"浮萍随水漂泊，聚散不定。比喻向来不认识的人偶然相遇。",
    "source":"《滕王阁序》",
    "example":"我们萍水相逢，却成了好朋友。"
  },
  {
    "word":"迫不及待","pinyin":"pò bù jí dài",
    "meaning":"急得不能再等待了。形容心情急切。",
    "source":"《镜花缘》",
    "example":"孩子们迫不及待地拆开了礼物。"
  },
  {
    "word":"奇花异草","pinyin":"qí huā yì cǎo",
    "meaning":"稀奇少见的花草。",
    "source":"《西京杂记》",
    "example":"植物园里种满了各种奇花异草。"
  },
  {
    "word":"恰如其分","pinyin":"qià rú qí fèn",
    "meaning":"指办事或说话正合分寸。",
    "source":"《绿野仙踪》",
    "example":"他的点评恰如其分，既指出了问题又不伤人。"
  },
  {
    "word":"千变万化","pinyin":"qiān biàn wàn huà",
    "meaning":"形容变化极多。",
    "source":"《庄子·田子方》",
    "example":"市场形势千变万化，我们必须灵活应对。"
  },
  {
    "word":"前功尽弃","pinyin":"qián gōng jìn qì",
    "meaning":"以前的功劳全部丢失。也指以前的努力全部白费。",
    "source":"《战国策·西周策》",
    "example":"都坚持到最后一步了，千万不能前功尽弃。"
  },
  {
    "word":"青梅竹马","pinyin":"qīng méi zhú mǎ",
    "meaning":"形容男女儿童之间两小无猜的情状。",
    "source":"《长干行》",
    "example":"他们俩青梅竹马，从小一起长大。"
  },
  {
    "word":"情不自禁","pinyin":"qíng bù zì jīn",
    "meaning":"感情激动得不能控制。",
    "source":"《胡笳十八拍》",
    "example":"听到好消息，她情不自禁地跳了起来。"
  },
  {
    "word":"忍辱负重","pinyin":"rěn rǔ fù zhòng",
    "meaning":"为了完成艰巨的任务，忍受暂时的屈辱。",
    "source":"《三国志·吴书·陆逊传》",
    "example":"他忍辱负重多年，终于等来了证明自己的机会。"
  },
  {
    "word":"如虎添翼","pinyin":"rú hǔ tiān yì",
    "meaning":"好像老虎长上了翅膀。比喻强有力的人得到帮助变得更加强有力。",
    "source":"《心书·兵机》",
    "example":"有了这笔投资，公司如虎添翼，发展更加迅猛。"
  },
  {
    "word":"如雷贯耳","pinyin":"rú léi guàn ěr",
    "meaning":"响亮得像雷声传进耳朵里。形容人的名声大。",
    "source":"《三国演义》",
    "example":"久仰大名，如雷贯耳，今日终于见面了。"
  },
  {
    "word":"如履薄冰","pinyin":"rú lǚ bó bīng",
    "meaning":"像走在薄冰上一样。比喻行事极为谨慎，存有戒心。",
    "source":"《诗经·小雅》",
    "example":"新上任的经理每做一个决定都如履薄冰。"
  },
  {
    "word":"三思而行","pinyin":"sān sī ér xíng",
    "meaning":"经过反复考虑，然后再去做。",
    "source":"《论语·公冶长》",
    "example":"重大决策一定要三思而行，不能冲动。"
  },
  {
    "word":"神采奕奕","pinyin":"shén cǎi yì yì",
    "meaning":"形容精力旺盛，容光焕发。",
    "source":"《二十年目睹之怪现状》",
    "example":"他睡了一觉之后神采奕奕，完全不像熬夜工作过。"
  },
  {
    "word":"生龙活虎","pinyin":"shēng lóng huó hǔ",
    "meaning":"形容活泼矫健，富有生气。",
    "source":"《朱子语类》",
    "example":"球场上的小伙子们个个生龙活虎。"
  },
  {
    "word":"实事求是","pinyin":"shí shì qiú shì",
    "meaning":"指从实际对象出发，探求事物的内部联系及其发展的规律性。",
    "source":"《汉书·河间献王刘德传》",
    "example":"做研究要实事求是，不能弄虚作假。"
  },
  {
    "word":"世外桃源","pinyin":"shì wài táo yuán",
    "meaning":"比喻不受外界影响的地方或理想中的美好地方。",
    "source":"《桃花源记》",
    "example":"这个小镇宁静安逸，宛如世外桃源。"
  },
  {
    "word":"手不释卷","pinyin":"shǒu bù shì juàn",
    "meaning":"书本不离手。形容勤奋好学。",
    "source":"《三国志·吴书·吕蒙传》",
    "example":"他酷爱读书，几乎手不释卷。"
  },
  {
    "word":"水滴石穿","pinyin":"shuǐ dī shí chuān",
    "meaning":"水不停地滴，石头也能被滴穿。比喻只要有恒心，不断努力，事情一定成功。",
    "source":"《汉书·枚乘传》",
    "example":"学习不可急功近利，要靠水滴石穿的坚持。"
  },
  {
    "word":"水落石出","pinyin":"shuǐ luò shí chū",
    "meaning":"水落下去，水底的石头就露出来。比喻事情的真相完全显露出来。",
    "source":"《后赤壁赋》",
    "example":"相信真相迟早会水落石出的。"
  },
  {
    "word":"顺手牵羊","pinyin":"shùn shǒu qiān yáng",
    "meaning":"顺手把人家的羊牵走。比喻趁势将敌手捉住或乘机利用别人。现比喻乘机拿走别人的东西。",
    "source":"《三十六计》",
    "example":"他在商场试衣服时顺手牵羊，被监控拍了下来。"
  },
  {
    "word":"四面楚歌","pinyin":"sì miàn chǔ gē",
    "meaning":"比喻陷入四面受敌、孤立无援的境地。",
    "source":"《史记·项羽本纪》",
    "example":"公司如今四面楚歌，面临严峻的生存危机。"
  },
  {
    "word":"谈笑风生","pinyin":"tán xiào fēng shēng",
    "meaning":"谈话时有说有笑，兴致很高。形容谈话谈得高兴而有风趣。",
    "source":"《念奴娇·赠夏成玉》",
    "example":"晚宴上大家谈笑风生，气氛非常融洽。"
  },
  {
    "word":"天衣无缝","pinyin":"tiān yī wú fèng",
    "meaning":"比喻事物周密完善，找不出什么毛病。",
    "source":"《灵怪录·郭翰》",
    "example":"整个计划安排得天衣无缝，堪称完美。"
  },
  {
    "word":"同甘共苦","pinyin":"tóng gān gòng kǔ",
    "meaning":"共同享受幸福，共同担当艰苦。",
    "source":"《战国策·燕策一》",
    "example":"团队成员同甘共苦，一起度过了最艰难的时期。"
  },
  {
    "word":"推陈出新","pinyin":"tuī chén chū xīn",
    "meaning":"指去掉旧事物的糟粕，取其精华，并使它向新的方向发展。",
    "source":"《瓯北诗话》",
    "example":"传统文化需要推陈出新，才能被年轻人接受。"
  },
  {
    "word":"万无一失","pinyin":"wàn wú yī shī",
    "meaning":"绝对不会出差错。",
    "source":"《史记·淮阴侯列传》",
    "example":"经过反复测试，确保万无一失后我们才会正式发布。"
  },
  {
    "word":"万象更新","pinyin":"wàn xiàng gēng xīn",
    "meaning":"事物或景象改换了样子，出现了一番新气象。",
    "source":"《红楼梦》",
    "example":"新春佳节，万象更新，祝大家新年快乐。"
  },
  {
    "word":"忘恩负义","pinyin":"wàng ēn fù yì",
    "meaning":"忘记别人对自己的好处，反而做出对不起别人的事。",
    "source":"《魏书·萧宝夤传》",
    "example":"我们帮了他这么多，他却忘恩负义，实在令人寒心。"
  },
  {
    "word":"威风凛凛","pinyin":"wēi fēng lǐn lǐn",
    "meaning":"形容声势或气派使人敬畏。",
    "source":"《三国演义》",
    "example":"将军威风凛凛地检阅部队。"
  },
  {
    "word":"文武双全","pinyin":"wén wǔ shuāng quán",
    "meaning":"文才与武功同时具备。",
    "source":"《旧唐书·李光弼传》",
    "example":"这位将军文武双全，既能写诗又能打仗。"
  },
  {
    "word":"闻所未闻","pinyin":"wén suǒ wèi wén",
    "meaning":"听到了从来没有听到过的事。形容事物新奇罕见。",
    "source":"《史记·郦生陆贾列传》",
    "example":"他讲的探险经历真是闻所未闻，太精彩了。"
  },
  {
    "word":"无微不至","pinyin":"wú wēi bù zhì",
    "meaning":"无论如何细微，都能周全照应。形容关怀、照顾得非常细心周到。",
    "source":"《儿女英雄传》",
    "example":"她对孩子的照顾无微不至。"
  },
  {
    "word":"相见恨晚","pinyin":"xiāng jiàn hèn wǎn",
    "meaning":"只恨相见得太晚。形容一见如故，意气极其相投。",
    "source":"《史记·平津侯主父列传》",
    "example":"我们聊得特别投机，真有相见恨晚的感觉。"
  },
  {
    "word":"笑逐颜开","pinyin":"xiào zhú yán kāi",
    "meaning":"笑得使面容舒展开来。形容满脸笑容，十分高兴的样子。",
    "source":"《水浒传》",
    "example":"孩子们收到礼物后个个笑逐颜开。"
  },
  {
    "word":"心有灵犀","pinyin":"xīn yǒu líng xī",
    "meaning":"比喻恋爱着的男女双方心心相印。现多比喻比方对彼此的心思都能心领神会。",
    "source":"《无题》",
    "example":"好朋友之间往往心有灵犀，不用说就知道对方在想什么。"
  },
  {
    "word":"兴高采烈","pinyin":"xìng gāo cǎi liè",
    "meaning":"原指文章志趣高尚，言词犀利。后多形容兴致高，精神饱满。",
    "source":"《文心雕龙》",
    "example":"大家兴高采烈地讨论着旅行计划。"
  },
  {
    "word":"胸无点墨","pinyin":"xiōng wú diǎn mò",
    "meaning":"肚子里没有一点墨水。指人没有文化。",
    "source":"《阅微草堂笔记》",
    "example":"这个人胸无点墨却喜欢附庸风雅。"
  },
  {
    "word":"栩栩如生","pinyin":"xǔ xǔ rú shēng",
    "meaning":"指艺术形象非常逼真，如同活的一样。",
    "source":"《庄子·齐物论》",
    "example":"这幅画画得栩栩如生，花朵好像会飘香。"
  },
  {
    "word":"悬崖勒马","pinyin":"xuán yá lè mǎ",
    "meaning":"在高高的山崖边上勒住马。比喻到了危险的边缘及时清醒回头。",
    "source":"《阅微草堂笔记》",
    "example":"还好你悬崖勒马，否则后果不堪设想。"
  },
  {
    "word":"雪中送炭","pinyin":"xuě zhōng sòng tàn",
    "meaning":"在下雪天给人送炭取暖。比喻在别人急需时给以物质上或精神上的帮助。",
    "source":"《大雪送炭与芥隐》",
    "example":"在我最困难的时候，他的帮助犹如雪中送炭。"
  },
  {
    "word":"鸦雀无声","pinyin":"yā què wú shēng",
    "meaning":"连乌鸦麻雀的声音都没有。形容非常静。",
    "source":"《景德传灯录》",
    "example":"考场里鸦雀无声，同学们都在认真做题。"
  },
  {
    "word":"眼花缭乱","pinyin":"yǎn huā liáo luàn",
    "meaning":"看着复杂纷繁的东西而感到迷乱。",
    "source":"《西厢记》",
    "example":"商场里琳琅满目的商品让人眼花缭乱。"
  },
  {
    "word":"叶落归根","pinyin":"yè luò guī gēn",
    "meaning":"树叶从树根生发出来，凋落后最终还是回到树根。比喻事物总有一定的归宿。",
    "source":"《景德传灯录》",
    "example":"老人希望叶落归根，回到故乡安度晚年。"
  },
  {
    "word":"一帆风顺","pinyin":"yī fān fēng shùn",
    "meaning":"船挂着满帆顺风行驶。比喻非常顺利，没有任何阻碍。",
    "source":"《送崔爽之湖南》",
    "example":"祝你在新的工作岗位上万事如意，一帆风顺。"
  },
  {
    "word":"一毛不拔","pinyin":"yī máo bù bá",
    "meaning":"一根汗毛也不肯拔。原指杨朱的极端为我主义。后形容为人非常吝啬自私。",
    "source":"《孟子·尽心上》",
    "example":"他真是个一毛不拔的铁公鸡。"
  },
  {
    "word":"一视同仁","pinyin":"yī shì tóng rén",
    "meaning":"原指圣人对百姓一样看待，同施仁爱。后多表示对人同样看待，不分厚薄。",
    "source":"《原人》",
    "example":"领导对员工要一视同仁，公平对待。"
  },
  {
    "word":"义不容辞","pinyin":"yì bù róng cí",
    "meaning":"道义上不允许推辞。",
    "source":"《三国演义》",
    "example":"帮助有需要的同事，我们义不容辞。"
  },
  {
    "word":"异口同声","pinyin":"yì kǒu tóng shēng",
    "meaning":"不同的嘴说出相同的话。指大家说得都一样。",
    "source":"《宋书·庾炳之传》",
    "example":"大家异口同声地推荐他当班长。"
  },
  {
    "word":"迎刃而解","pinyin":"yíng rèn ér jiě",
    "meaning":"原意是说，劈竹子时，头上几节一破开，下面的顺着刀口自己就裂开了。比喻处理事情、解决问题很顺利。",
    "source":"《晋书·杜预传》",
    "example":"找到了关键问题所在，其他难题就迎刃而解了。"
  },
  {
    "word":"优胜劣汰","pinyin":"yōu shèng liè tài",
    "meaning":"指生物在生存竞争中适应力强的保存下来，适应力差的被淘汰。",
    "source":"《进化论》",
    "example":"市场竞争遵循优胜劣汰的规律。"
  },
  {
    "word":"游刃有余","pinyin":"yóu rèn yǒu yú",
    "meaning":"刀刃运转于骨节空隙中，有回旋的余地。比喻技术熟练，经验丰富，解决问题毫不费力。",
    "source":"《庄子·养生主》",
    "example":"以他的能力来做这项工作，游刃有余。"
  },
  {
    "word":"源远流长","pinyin":"yuán yuǎn liú cháng",
    "meaning":"源头很远，水流很长。比喻历史悠久。",
    "source":"《唐睢阳守论》",
    "example":"中华文化源远流长，博大精深。"
  },
  {
    "word":"运筹帷幄","pinyin":"yùn chóu wéi wò",
    "meaning":"在军帐内对军略做全面计划。泛指筹划决策。",
    "source":"《史记·高祖本纪》",
    "example":"他运筹帷幄，为大选制定了周密的策略。"
  },
  {
    "word":"再接再厉","pinyin":"zài jiē zài lì",
    "meaning":"比喻继续努力，再加一把劲。",
    "source":"《斗鸡联句》",
    "example":"成绩属于过去，让我们再接再厉，创造更好的明天。"
  },
  {
    "word":"沾沾自喜","pinyin":"zhān zhān zì xǐ",
    "meaning":"形容自以为不错而得意的样子。",
    "source":"《史记·魏其武安侯列传》",
    "example":"考了90分不要沾沾自喜，还有很大的进步空间。"
  },
  {
    "word":"张冠李戴","pinyin":"zhāng guān lǐ dài",
    "meaning":"把姓张的帽子戴到姓李的头上。比喻认错了对象，弄错了事实。",
    "source":"《留青日札》",
    "example":"你把这两个概念搞混了，完全是张冠李戴。"
  },
  {
    "word":"朝气蓬勃","pinyin":"zhāo qì péng bó",
    "meaning":"形容充满了生命和活力。",
    "source":"《革命军》",
    "example":"这群年轻人朝气蓬勃，是公司未来的希望。"
  },
  {
    "word":"知己知彼","pinyin":"zhī jǐ zhī bǐ",
    "meaning":"原意是如果对敌我双方的情况都能了解透彻，打起仗来就可以立于不败之地。泛指对双方情况都很了解。",
    "source":"《孙子·谋攻》",
    "example":"知己知彼，方能百战不殆。"
  },
  {
    "word":"指鹿为马","pinyin":"zhǐ lù wéi mǎ",
    "meaning":"指着鹿，说是马。比喻故意颠倒黑白，混淆是非。",
    "source":"《史记·秦始皇本纪》",
    "example":"证据确凿的事你还指鹿为马，太过分了。"
  },
  {
    "word":"志同道合","pinyin":"zhì tóng dào hé",
    "meaning":"志趣相同，意见一致。",
    "source":"《三国志·魏书·陈群传》",
    "example":"我们志同道合，一起创办了这家公司。"
  },
  {
    "word":"纸上谈兵","pinyin":"zhǐ shàng tán bīng",
    "meaning":"在纸面上谈论打仗。比喻空谈理论，不能解决实际问题。",
    "source":"《史记·廉颇蔺相如列传》",
    "example":"你的方案听起来很完美，但会不会又是纸上谈兵？"
  },
  {
    "word":"置之度外","pinyin":"zhì zhī dù wài",
    "meaning":"放在考虑之外。指不把个人的生死利害等放在心上。",
    "source":"《后汉书·隗嚣传》",
    "example":"为了救人，消防员把自己的安危置之度外。"
  },
  {
    "word":"众所周知","pinyin":"zhòng suǒ zhōu zhī",
    "meaning":"大家普遍知道的。",
    "source":"《朱子语类》",
    "example":"众所周知，地球绕太阳旋转。"
  },
  {
    "word":"众志成城","pinyin":"zhòng zhì chéng chéng",
    "meaning":"万众一心，像坚固的城墙一样不可摧毁。比喻团结一致，力量无比强大。",
    "source":"《国语·周语下》",
    "example":"只要大家众志成城，就没有迈不过去的坎。"
  },
  {
    "word":"自力更生","pinyin":"zì lì gēng shēng",
    "meaning":"依靠自己的力量，重新获得生命力。",
    "source":"《毛泽东选集》",
    "example":"公司决定自力更生，自行研发核心技术。"
  },
  {
    "word":"走马观花","pinyin":"zǒu mǎ guān huā",
    "meaning":"骑在奔跑的马上看花。原形容事情如意，心境愉快。后多指大略地观察一下。",
    "source":"《登科后》",
    "example":"跟团旅游只能走马观花，很难深入了解当地文化。"
  },
  {
    "word":"左右逢源","pinyin":"zuǒ yòu féng yuán",
    "meaning":"到处遇到充足的水源。原指赏识广博，应付裕如。后也比喻做事得心应手，非常顺利。",
    "source":"《孟子·离娄下》",
    "example":"他的人际关系处理得左右逢源，公司上下都喜欢他。"
  },
  {
    "word":"坐享其成","pinyin":"zuò xiǎng qí chéng",
    "meaning":"自己不出力而享受别人取得的成果。",
    "source":"《读通鉴论·唐德宗》",
    "example":"天下没有免费的午餐，想成功就不能坐享其成。"
  },
  {
    "word":"爱屋及乌","pinyin":"ài wū jí wū",
    "meaning":"因为爱一个人而连带爱他屋上的乌鸦。比喻爱一个人而连带地关心到与他有关的人或物。",
    "source":"《尚书大传·大战》",
    "example":"她喜欢男朋友，连他的小狗也爱屋及乌了。"
  },
  {
    "word":"暗度陈仓","pinyin":"àn dù chén cāng",
    "meaning":"指正面迷惑敌人，而从侧翼进行突然袭击。比喻暗中进行活动。",
    "source":"《史记·高祖本纪》",
    "example":"明修栈道暗度陈仓是经典的军事策略。"
  },
  {
    "word":"包罗万象","pinyin":"bāo luó wàn xiàng",
    "meaning":"形容内容丰富，应有尽有。",
    "source":"《黄帝宅经》",
    "example":"这个博物馆包罗万象，逛一天都不够。"
  },
  {
    "word":"鞭长莫及","pinyin":"biān cháng mò jí",
    "meaning":"原意是说虽然鞭子长，但是不应该打到马肚子上。后比喻力量达不到。",
    "source":"《左传·宣公十五年》",
    "example":"公司在海外的业务，总部有时候鞭长莫及。"
  },
  {
    "word":"变幻莫测","pinyin":"biàn huàn mò cè",
    "meaning":"变化多端，不可预测。",
    "source":"《滕王阁序》",
    "example":"六月的天气变幻莫测，出门最好带把伞。"
  },
  {
    "word":"别有洞天","pinyin":"bié yǒu dòng tiān",
    "meaning":"比喻另有一番境界。形容风景奇特或艺术创作引人入胜。",
    "source":"《镜花缘》",
    "example":"穿过狭窄的走廊，里面别有洞天，是一片美丽的花园。"
  },
  {
    "word":"冰清玉洁","pinyin":"bīng qīng yù jié",
    "meaning":"像冰那样清澈透明，像玉那样洁白无瑕。比喻人的品德高尚纯洁。",
    "source":"《魏书·广陵王元羽传》",
    "example":"她冰清玉洁的品格赢得了大家的尊重。"
  },
  {
    "word":"博大精深","pinyin":"bó dà jīng shēn",
    "meaning":"形容思想和学识广博高深。",
    "source":"《论语·子张》",
    "example":"中华文化博大精深，值得我们一生去学习。"
  },
  {
    "word":"不拘小节","pinyin":"bù jū xiǎo jié",
    "meaning":"不为小事所约束。多指不注意生活小事。",
    "source":"《后汉书·虞延传》",
    "example":"他这个人不拘小节，但大事上从来不含糊。"
  },
  {
    "word":"不堪设想","pinyin":"bù kān shè xiǎng",
    "meaning":"未来情况不能想象。指预料事情会发展到很坏的地步。",
    "source":"《二十年目睹之怪现状》",
    "example":"如果这个漏洞不及时修复，后果不堪设想。"
  },
  {
    "word":"层出不穷","pinyin":"céng chū bù qióng",
    "meaning":"接连不断地出现，没有穷尽。",
    "source":"《宋史·何基传》",
    "example":"科技领域的创新层出不穷，令人目不暇接。"
  },
  {
    "word":"沉默寡言","pinyin":"chén mò guǎ yán",
    "meaning":"性情沉静，很少说话。",
    "source":"《旧唐书·郭子仪传》",
    "example":"他平时沉默寡言，但一谈到专业领域就滔滔不绝。"
  },
  {
    "word":"诚心诚意","pinyin":"chéng xīn chéng yì",
    "meaning":"形容十分真挚诚恳。",
    "source":"《后汉书·马援传》",
    "example":"我诚心诚意地向你道歉，希望你能原谅。"
  }
];

/* ----- 以下按拼音首字母分组的快捷索引，方便前端快速搜索 ----- */

/**
 * 按关键词搜索成语（支持：成语名、拼音、释义模糊搜索）
 * @param {string} keyword 搜索关键词
 * @returns {Array} 匹配的成语列表
 */
function searchIdioms(keyword) {
  if (!keyword || keyword.trim() === '') {
    return IDIOM_DB.slice(0, 20); // 返回前20条
  }
  var kw = keyword.trim().toLowerCase();
  var results = [];
  for (var i = 0; i < IDIOM_DB.length; i++) {
    var item = IDIOM_DB[i];
    if (item.word.indexOf(kw) !== -1 ||
        item.pinyin.toLowerCase().indexOf(kw) !== -1 ||
        item.meaning.indexOf(kw) !== -1) {
      results.push(item);
    }
  }
  return results;
}

/**
 * 根据拼音首字母获取成语列表
 * @param {string} letter 拼音首字母
 * @returns {Array} 成语列表
 */
function getIdiomsByLetter(letter) {
  var results = [];
  for (var i = 0; i < IDIOM_DB.length; i++) {
    var firstChar = IDIOM_DB[i].pinyin.charAt(0).toUpperCase();
    if (firstChar === letter.toUpperCase()) {
      results.push(IDIOM_DB[i]);
    }
  }
  return results;
}

/**
 * 随机获取一个成语
 * @returns {Object} 单个成语对象
 */
function getRandomIdiom() {
  var idx = Math.floor(Math.random() * IDIOM_DB.length);
  return IDIOM_DB[idx];
}
