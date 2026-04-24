// 题库数据
// 建议：如果以后题目太多，可以按章节拆分成多个数组，然后在这里合并
const rawQuestionData = [
        // ---------------- 第1章 绪论 ----------------
        {id: "ch1_term_1", chapter: "ch1", type: "term", question: "Cell biology (细胞生物学)", answer: "研究细胞的结构、功能、生命活动规律及其与环境的相互关系的科学。"},
        {id: "ch1_term_2", chapter: "ch1", type: "term", question: "Protoplast (原生质体)", answer: "指植物或微生物细胞去除细胞壁后，由细胞膜包裹的具有生命活性的部分。"},
        {id: "ch1_term_3", chapter: "ch1", type: "term", question: "Eukaryotic cell (真核细胞)", answer: "具有由核膜包裹的细胞核和多种膜性细胞器的细胞，如动物、植物、真菌的细胞。"},
        {id: "ch1_term_4", chapter: "ch1", type: "term", question: "Resolution (分辨率)", answer: "显微镜或成像系统中能够区分两个相邻点的最小距离，分辨率越高，图像越清晰。"},
        {id: "ch1_term_5", chapter: "ch1", type: "term", question: "Cell fusion (细胞融合)", answer: "两个或多个细胞合并形成一个杂交细胞的过程。"},
        {id: "ch1_qa_1", chapter: "ch1", type: "qa", question: "How can the modern interpretation of the cell theory, 'The cell is the fundamental unit of life,' be understood?", answer: "1. 结构上：一切生命体都由细胞构成；\n2. 功能上：新陈代谢、能量转换、信息传递等都在细胞内完成；\n3. 细胞是表现生命特征的最低结构层次。"},
        {id: "ch1_qa_2", chapter: "ch1", type: "qa", question: "简述真核细胞的三大结构体系及其功能。", answer: "1. 生物膜体系：包括细胞膜、核膜、内质网等，进行物质运输和能量转换；\n2. 遗传信息表达体系：包括细胞核、核糖体，负责DNA复制和蛋白质合成；\n3. 细胞骨架体系：包括微管、微丝、中间纤维，维持细胞形态和运动。"},

        // ---------------- 第3章 质膜 ----------------
        {id: "ch3_term_1", chapter: "ch3", type: "term", question: "Plasma membrane (质膜)", answer: "细胞膜，是包围在细胞外层的膜结构，主要由脂质双层和蛋白质组成。"},
        {id: "ch3_term_2", chapter: "ch3", type: "term", question: "Biological membrane (生物膜)", answer: "细胞内外各种膜结构的总称，包括质膜和细胞器膜，具有选择透过性。"},
        {id: "ch3_term_3", chapter: "ch3", type: "term", question: "Lipid raft (脂筏)", answer: "膜中富含胆固醇和鞘脂的微区，参与信号转导和膜蛋白的聚集。"},
        {id: "ch3_term_4", chapter: "ch3", type: "term", question: "Membrane skeleton (膜骨架)", answer: "位于膜内侧的蛋白质网络，维持膜的结构稳定性和细胞形态。"},
        {id: "ch3_term_5", chapter: "ch3", type: "term", question: "Liposome (脂质体)", answer: "人工构建的由磷脂双层组成的囊泡，常用于膜研究和药物递送。"},
        {id: "ch3_fill_1", chapter: "ch3", type: "fill", question: "The four common structural models of biological membranes are...", answer: "片层结构模型、单位膜模型、流动镶嵌模型、板块镶嵌模型"},
        {id: "ch3_fill_2", chapter: "ch3", type: "fill", question: "Membrane lipids mainly include...", answer: "磷脂 (Phospholipids)、胆固醇 (Cholesterol)、糖脂 (Glycolipids)"},
        {id: "ch3_fill_3", chapter: "ch3", type: "fill", question: "Membrane proteins can be classified into...", answer: "整合蛋白 (Integral)、外周蛋白 (Peripheral)、脂锚定蛋白 (Lipid-anchored)"},
        {id: "ch3_fill_4", chapter: "ch3", type: "fill", question: "The most fundamental properties of the cell membrane are...", answer: "流动性 (Fluidity) 和 不对称性 (Asymmetry)"},
        {id: "ch3_fill_5", chapter: "ch3", type: "fill", question: "A commonly used material for studying membranes is...", answer: "脂质体 (Liposome)"},
        {id: "ch3_mcq_1", chapter: "ch3", type: "mcq", question: "The main function of biological membranes is ( )", options: ["A. Synthesizing proteins", "B. Providing energy", "C. Compartmentalization", "D. Protein sorting"], correct: 2, answer: "C. Compartmentalization (细胞区室化)"},
        {id: "ch3_mcq_2", chapter: "ch3", type: "mcq", question: "The main mode of movement contributing to membrane lipid fluidity is ( )", options: ["A. Lateral movement", "B. Flip-flop movement", "C. Rotational movement", "D. Wobbling movement"], correct: 0, answer: "A. Lateral movement (侧向扩散) 是最主要的。"},
        {id: "ch3_mcq_3", chapter: "ch3", type: "mcq", question: "In the lipid bilayer, the arrangement of the lipid molecules that form the membrane skeleton is such that ( )", options: ["A. Hydrophilic/hydrophobic orientation uncertain", "B. Hydrophilic ends face inner surface", "C. Hydrophobic ends face outer surface", "D. Hydrophobic ends are in the middle"], correct: 3, answer: "D. 疏水端位于双层中间 (Hydrophobic ends are in the middle)"},
        {id: "ch3_mcq_4", chapter: "ch3", type: "mcq", question: "Fluorescence recovery after photobleaching (FRAP) technology verifies ( )", options: ["A. Asymmetry of membrane proteins", "B. Fluidity of membrane proteins", "C. Asymmetry of lipids", "D. None of the above"], correct: 1, answer: "B. Fluidity of membrane proteins (膜蛋白的流动性)"},
        {id: "ch3_mcq_5", chapter: "ch3", type: "mcq", question: "The currently widely accepted molecular structure model of biological membranes is ( )", options: ["A. Lamellar structure model", "B. Unit membrane model", "C. Fluid mosaic model", "D. Plate mosaic model"], correct: 2, answer: "C. Fluid mosaic model (流动镶嵌模型)"},
        {id: "ch3_mcq_6", chapter: "ch3", type: "mcq", question: "The extracellular leaflet fracture face refers to ( )", options: ["A. ES", "B. PS", "C. EF", "D. PF"], correct: 2, answer: "C. EF (Extracellular Face, 细胞外小页断裂面)"},
        {id: "ch3_tf_1", chapter: "ch3", type: "tf", question: "Mature red blood cells are a good material for studying the plasma membrane as they have no nucleus and no endomembrane system.", correct: true, answer: "True (√)"},
        {id: "ch3_tf_2", chapter: "ch3", type: "tf", question: "The transmembrane regions of all membrane proteins are in an α-helical structure.", correct: false, answer: "False (×). 也有β桶结构 (如孔蛋白)。"},
        {id: "ch3_tf_3", chapter: "ch3", type: "tf", question: "If the ionic strength of the solution used to treat blood cells is changed, and both spectrin and actin are removed, this indicates that these two proteins are not integral proteins.", correct: true, answer: "True (√). 改变离子强度能洗脱的是外周蛋白。"},
        {id: "ch3_tf_4", chapter: "ch3", type: "tf", question: "All membrane carbohydrate molecules are located on the outer surface of the membrane.", correct: true, answer: "True (√). 或位于细胞器腔面（等同于胞外）。"},
        {id: "ch3_tf_5", chapter: "ch3", type: "tf", question: "In the lipid bilayer of biological membranes, the more unsaturated fatty acids present, the lower the phase transition temperature and the greater the membrane fluidity.", correct: true, answer: "True (√). 不饱和脂肪酸增加流动性。"},
        {id: "ch3_qa_1", chapter: "ch3", type: "qa", question: "What are the main characteristics of the biological membrane structure?", answer: "① 流动性：脂质和蛋白质可在膜中移动；\n② 不对称性：膜内外层脂质和蛋白质分布不同；\n③ 选择透过性：控制物质进出细胞；\n④ 含有膜蛋白和糖类，参与识别和信号转导。"},
        {id: "ch3_qa_2", chapter: "ch3", type: "qa", question: "What are the basic functions of the plasma membrane?", answer: "① 分隔细胞与外界环境；\n② 控制物质进出；\n③ 参与细胞识别与信号转导；\n④ 维持细胞内环境稳定；\n⑤ 参与细胞运动和形态维持。"},
        {id: "ch3_qa_3", chapter: "ch3", type: "qa", question: "What is the dual regulatory role of cholesterol in membrane fluidity?", answer: "胆固醇具有双重调节作用：\n1. 在高温下，限制脂质运动，降低膜流动性，防止膜解体；\n2. 在低温下，干扰脂质紧密堆积，防止结晶，增加膜的流动性。"},

        // ---------------- 第4章 跨膜运输 ----------------
        {id: "ch4_term_1", chapter: "ch4", type: "term", question: "Membrane transport protein (转运蛋白)", answer: "镶嵌在膜上的蛋白质，负责协助物质跨膜运输。"},
        {id: "ch4_term_2", chapter: "ch4", type: "term", question: "Ion channel (离子通道)", answer: "膜上的孔道蛋白，可选择性允许特定离子通过。"},
        {id: "ch4_term_3", chapter: "ch4", type: "term", question: "Simple diffusion (简单扩散)", answer: "小分子物质顺浓度梯度自由穿过脂双层的过程，不需能量和蛋白协助。"},
        {id: "ch4_term_4", chapter: "ch4", type: "term", question: "Active transport (主动运输)", answer: "逆浓度梯度运输物质，需要载体蛋白和能量（如ATP）参与的过程。"},
        {id: "ch4_term_5", chapter: "ch4", type: "term", question: "Endocytosis (胞吞作用)", answer: "细胞通过膜包裹物质形成囊泡，将其摄入细胞内的过程。"},
        {id: "ch4_fill_1", chapter: "ch4", type: "fill", question: "Membrane transport proteins can be divided into two major categories: ________ and ________.", answer: "载体蛋白 (Carrier proteins); 通道蛋白 (Channel proteins)"},
        {id: "ch4_fill_2", chapter: "ch4", type: "fill", question: "Depending on the activating signal, ion channels can be classified into ________, ________, and ________ types.", answer: "电压门控 (Voltage-gated), 配体门控 (Ligand-gated), 机械门控 (Mechanically-gated)"},
        {id: "ch4_fill_3", chapter: "ch4", type: "fill", question: "The transport modes for small molecules across the cell membrane are ________, ________, and ________.", answer: "简单扩散 (Simple diffusion), 协助扩散 (Facilitated diffusion), 主动运输 (Active transport)"},
        {id: "ch4_fill_4", chapter: "ch4", type: "fill", question: "The permeability of the lipid bilayer to solutes depends on ________ and ________.", answer: "溶质大小 (Solute size), 脂溶性 (Lipid solubility)"},
        {id: "ch4_fill_5", chapter: "ch4", type: "fill", question: "ATP-driven pumps can be categorized into ________, ________, ________, and ________.", answer: "P型泵 (P-type), V型泵 (V-type), F型泵 (F-type), ABC转运蛋白 (ABC transporters)"},
        {id: "ch4_mcq_1", chapter: "ch4", type: "mcq", question: "Which transport mechanism does low-density lipoprotein (LDL) rely on for cellular uptake? ( )", options: ["A. Active transport", "B. Facilitated diffusion", "C. Receptor-mediated endocytosis", "D. Simple diffusion"], correct: 2, answer: "C. 受体介导的胞吞作用 (Receptor-mediated endocytosis)。"},
        {id: "ch4_mcq_2", chapter: "ch4", type: "mcq", question: "Among the following cellular transport mechanisms, which one is a passive transport that does not require energy input? ( )", options: ["A. Sodium-potassium pump", "B. Endocytosis", "C. Carrier protein transport", "D. Vesicular transport"], correct: 2, answer: "C. Carrier protein transport (载体蛋白转运)。"},
        {id: "ch4_mcq_3", chapter: "ch4", type: "mcq", question: "What is a significant characteristic that distinguishes ion channel proteins from carrier proteins? ( )", options: ["A. Lower transport rate", "B. Extremely high hydrophilicity", "C. Lower protein selectivity", "D. Ion channels are gated"], correct: 3, answer: "D. Ion channels are gated (离子通道是门控的)。"},
        {id: "ch4_mcq_4", chapter: "ch4", type: "mcq", question: "The primary form of energy source for active transport is ( )", options: ["A. ATP-driven pumps", "B. Light-driven pumps", "C. Cotransporters", "D. None of the above"], correct: 0, answer: "A. ATP-driven pumps (ATP驱动泵)。"},
        {id: "ch4_mcq_5", chapter: "ch4", type: "mcq", question: "Pinocytosis can be classified into ( )", options: ["A. Clathrin-dependent endocytosis", "B. Caveolae-dependent endocytosis", "C. Macropinocytosis", "D. All of the above"], correct: 3, answer: "D. All of the above (以上所有)。"},
        {id: "ch4_tf_1", chapter: "ch4", type: "tf", question: "Carrier proteins are analogous to enzymes, with the key difference being that carrier proteins do not modify the transported solute in any way.", correct: true, answer: "True (√). 载体蛋白类似酶但不改变底物。"},
        {id: "ch4_tf_2", chapter: "ch4", type: "tf", question: "Carrier proteins can perform both facilitated diffusion and active transport, whereas channel proteins only perform facilitated diffusion.", correct: true, answer: "True (√). 通道蛋白只能进行被动运输。"},
        {id: "ch4_tf_3", chapter: "ch4", type: "tf", question: "Vesicular transport involves the budding and fusion of biological membranes and is an energy-consuming process.", correct: true, answer: "True (√). 囊泡运输需要消耗能量。"},
        {id: "ch4_tf_4", chapter: "ch4", type: "tf", question: "The Na+-K+ pump is a transport protein universally present in the plasma membrane of eukaryotic cells, and its transport function is carried out by establishing a membrane potential.", correct: false, answer: "False (×). 它的主要功能是建立浓度梯度。"},
        {id: "ch4_tf_5", chapter: "ch4", type: "tf", question: "All active transport processes require energy expenditure and specific carrier proteins embedded in the membrane.", correct: true, answer: "True (√). 主动运输需要能量和载体。"},
        {id: "ch4_qa_1", chapter: "ch4", type: "qa", question: "Briefly describe the strategies cells employ to execute transmembrane transport for small molecules and macromolecules, respectively.", answer: "小分子主要通过简单扩散、协助扩散和主动运输跨膜；\n大分子则通过胞吞或胞吐作用，以囊泡形式进出细胞。"},
        {id: "ch4_qa_2", chapter: "ch4", type: "qa", question: "What are carrier proteins and channel proteins, and what are the differences in their functional mechanisms?", answer: "载体蛋白：通过与底物结合后发生构象变化来转运物质；\n通道蛋白：形成亲水孔道，允许特定离子快速通过，通常是门控的。"},
        {id: "ch4_qa_3", chapter: "ch4", type: "qa", question: "Briefly explain the working principle of the Na+-K+ pump and its main physiological functions.", answer: "原理：通过水解ATP，将3个Na⁺泵出细胞，2个K⁺泵入细胞。\n功能：维持细胞内外Na⁺/K⁺浓度梯度，参与维持膜电位、细胞体积稳定和神经冲动传导等。"},

        // ---------------- 第5/7章 内膜/能量 ----------------
        {id: "ch57_term_1", chapter: "ch5_7", type: "term", question: "Cytoplasmic matrix (细胞质基质)", answer: "细胞质中除细胞器以外的胶状物质，是细胞代谢的主要场所，含有多种酶、细胞骨架等。"},
        {id: "ch57_term_2", chapter: "ch5_7", type: "term", question: "Endomembrane system (内膜系统)", answer: "结构和功能上相关的膜性细胞器的总称，包括内质网、高尔基体、溶酶体、胞内体和液泡等。"},
        {id: "ch57_term_3", chapter: "ch5_7", type: "term", question: "Endoplasmic reticulum stress (内质网应激)", answer: "内质网内错误折叠蛋白蓄积引起的细胞应激反应，会启动未折叠蛋白反应(UPR)以恢复内质网稳态。"},
        {id: "ch57_term_4", chapter: "ch5_7", type: "term", question: "Protein glycosylation (蛋白质糖基化)", answer: "在酶的催化下，糖链转移到蛋白质特定氨基酸残基上的过程，包括N-连接和O-连接糖基化。"},
        {id: "ch57_term_5", chapter: "ch5_7", type: "term", question: "Primary reaction (原初反应)", answer: "光合作用中光能转化为电能的过程，包括光能的吸收、传递和转换。"},
        {id: "ch57_term_6", chapter: "ch5_7", type: "term", question: "Photochemical reaction (光化学反应)", answer: "物质吸收光能后发生的化学反应，包括电子激发、能量传递和电荷分离等。"},
        {id: "ch57_fill_1", chapter: "ch5_7", type: "fill", question: "O-linked glycosylation mainly occurs in the ________, and N-linked glycosylation occurs in the ________.", answer: "Golgi apparatus (高尔基体); Endoplasmic reticulum (内质网)"},
        {id: "ch57_fill_2", chapter: "ch5_7", type: "fill", question: "In N-linked glycoproteins, ________ binds to ________; in O-linked, ________ binds to ________.", answer: "N-acetylglucosamine binds to Asparagine; N-acetylgalactosamine binds to Serine/Threonine"},
        {id: "ch57_fill_3", chapter: "ch5_7", type: "fill", question: "The marker enzyme of lysosomes is ________, and for peroxisomes is ________.", answer: "Acid hydrolase (酸性水解酶/磷酸酶); Catalase (过氧化氢酶)"},
        {id: "ch57_fill_4", chapter: "ch5_7", type: "fill", question: "The mechanism that recognizes and degrades misfolded proteins in the cytoplasm is ________.", answer: "Ubiquitin-proteasome pathway (泛素-蛋白酶体途径)"},
        {id: "ch57_fill_5", chapter: "ch5_7", type: "fill", question: "The ultrastructure of mitochondria is divided into Outer membrane, ________, Inner membrane and ________.", answer: "Intermembrane space (膜间隙); Matrix (基质)"},
        {id: "ch57_fill_6", chapter: "ch5_7", type: "fill", question: "The ultrastructure of chloroplasts is divided into Outer membrane, Inner membrane and ________.", answer: "Thylakoid membrane (类囊体膜)"},
        {id: "ch57_fill_7", chapter: "ch5_7", type: "fill", question: "The five enzyme complexes on the inner mitochondrial membrane are Complex I-IV and ________.", answer: "ATP synthase (ATP合酶)"},
        {id: "ch57_fill_8", chapter: "ch5_7", type: "fill", question: "Mitochondria and chloroplasts originated from endosymbiotic ________ and ________.", answer: "Aerobic bacteria (好氧细菌); Cyanobacteria (蓝细菌)"},
        {id: "ch57_fill_9", chapter: "ch5_7", type: "fill", question: "Marker enzymes: Outer membrane (Monoamine oxidase), Inner membrane (________), Intermembrane space (________).", answer: "Cytochrome c oxidase (细胞色素c氧化酶); Adenylate kinase (腺苷酸激酶)"},
        {id: "ch57_fill_10", chapter: "ch5_7", type: "fill", question: "Photosynthetic carbon assimilation pathways include ________, ________ and CAM pathway.", answer: "C3 pathway; C4 pathway"},
        {id: "ch57_fill_11", chapter: "ch5_7", type: "fill", question: "Photosynthetic unit includes: ________ and Reaction center.", answer: "Light-harvesting pigment system (捕光色素系统)"},
        {id: "ch57_fill_12", chapter: "ch5_7", type: "fill", question: "Protein for mitochondrial fission is ________, based on ________ hydrolysis.", answer: "Drp1; GTP"},
        {id: "ch57_fill_13", chapter: "ch5_7", type: "fill", question: "ATP synthase stator: α, β, δ; Rotor: ________, ________.", answer: "γ (gamma), ε (epsilon)"},
        {id: "ch57_mcq_1", chapter: "ch5_7", type: "mcq", question: "The hydrolysis substrates of proteases in the Golgi do not include ( )", options: ["A. Proteins with signal sequences", "B. Proproteins", "C. Polypeptides", "D. Ubiquitinated proteins"], correct: 3, answer: "D. 泛素化蛋白通常在蛋白酶体或溶酶体降解，而不是作为高尔基体蛋白酶的底物（高尔基体主要是加工前体）。"},
        {id: "ch57_mcq_2", chapter: "ch5_7", type: "mcq", question: "Why are hydrolytic enzymes selectively transported into lysosomes? ( )", options: ["A. M6P marker", "B. Transit peptide", "C. Signal peptide", "D. Special amino acid sequence"], correct: 0, answer: "A. M6P (甘露糖-6-磷酸) 是溶酶体酶的分选信号。"},
        {id: "ch57_mcq_3", chapter: "ch5_7", type: "mcq", question: "The organelle that does not have a double membrane is ( )", options: ["A. Nucleus", "B. Autophagosome", "C. Mitochondrion", "D. Peroxisome"], correct: 3, answer: "D. 过氧化物酶体是单层膜。"},
        {id: "ch57_mcq_4", chapter: "ch5_7", type: "mcq", question: "Proteins in ER that recognize incorrectly folded proteins and promote refolding are ( )", options: ["A. Bip protein", "B. Sec61", "C. Calbindin", "D. PDI"], correct: 0, answer: "A. Bip (Hsp70家族) 结合疏水区帮助折叠。"},
        {id: "ch57_mcq_5", chapter: "ch5_7", type: "mcq", question: "Main functions of smooth ER are ( )", options: ["A. Detoxification", "B. Glycogen synthesis", "C. Lipid synthesis", "D. Glycolipid synthesis"], correct: 0, answer: "A. 解毒作用 (Detoxification) 是光面内质网的重要功能之一。(注：脂质合成也是主要功能)"},
        {id: "ch57_qa_1", chapter: "ch5_7", type: "qa", question: "Explain the types of protein glycosylation in the ER and Golgi, their differences and connections.", answer: "N-连接糖基化：发生在内质网，糖链连接到天冬酰胺(Asn)上，起始于共同的前体。\nO-连接糖基化：发生在高尔基体，糖链连接到丝氨酸(Ser)或苏氨酸(Thr)上，无共同前体，逐个添加单糖。"},
        {id: "ch57_qa_2", chapter: "ch5_7", type: "qa", question: "The Golgi apparatus is composed of three parts. Describe their main functions.", answer: "1. 顺面高尔基网(CGN)：分选来自内质网的蛋白，磷酸化溶酶体酶；\n2. 高尔基中间膜囊(Medial)：糖基化修饰的主要场所；\n3. 反面高尔基网(TGN)：蛋白质的分选与包装，将蛋白运往溶酶体、质膜或分泌泡。"},
        {id: "ch57_qa_3", chapter: "ch5_7", type: "qa", question: "Explain the functions of the endoplasmic reticulum.", answer: "粗面ER：蛋白质合成、折叠、修饰和质检；\n光面ER：脂质合成、解毒、糖原代谢、钙离子储存。"},
        {id: "ch57_qa_4", chapter: "ch5_7", type: "qa", question: "Differences between peroxisomes and lysosomes?", answer: "溶酶体：含酸性水解酶，参与细胞内消化，来自内膜系统；\n过氧化物酶体：含氧化酶和过氧化氢酶，参与脂肪酸β氧化和解毒，可自我分裂增殖。"},
        {id: "ch57_qa_5", chapter: "ch5_7", type: "qa", question: "Similarities and differences in structure of mitochondria and chloroplasts.", answer: "相同：双层膜结构，半自主性（有DNA/核糖体），能产生ATP；\n不同：线粒体内膜向内折叠成嵴，叶绿体有类囊体堆叠成基粒；线粒体进行氧化磷酸化，叶绿体进行光合磷酸化。"},
        {id: "ch57_qa_6", chapter: "ch5_7", type: "qa", question: "Molecular mechanism of mitochondrial fusion and fission.", answer: "分裂：Drp1蛋白在GTP水解驱动下在分裂位点缢缩；\n融合：外膜融合由Mfn1/2介导，内膜融合由Opa1介导，均需GTP参与。"},
        {id: "ch57_qa_7", chapter: "ch5_7", type: "qa", question: "Why are mitochondria and chloroplasts regarded as semi-autonomous organelles?", answer: "它们拥有自己的环状DNA、核糖体和tRNA，能进行DNA复制、转录和翻译，合成部分自身蛋白，但大部分蛋白仍由核基因编码，受细胞核调控。"},
        {id: "ch57_qa_8", chapter: "ch5_7", type: "qa", question: "Compare cyclic and non-cyclic photophosphorylation.", answer: "非循环：电子从水流向NADP+，产生ATP、NADPH和O2，涉及PSII和PSI；\n循环：电子在PSI中循环，只产生ATP，不产生NADPH和O2。"},
        {id: "ch57_qa_9", chapter: "ch5_7", type: "qa", question: "Structure of mitochondrial ATP synthase.", answer: "F0部分（疏水）：嵌入内膜，由a、b、c亚基组成，构成质子通道；\nF1部分（亲水）：突入基质，由α3β3γδε组成，β亚基具有催化ATP合成的活性。"},
        {id: "ch57_qa_10", chapter: "ch5_7", type: "qa", question: "Describe the 'Binding Change Mechanism' of ATP synthesis.", answer: "F1的三个β亚基轮流处于三种构象：O态(开放，结合ADP+Pi/释放ATP)、L态(疏松，结合底物)和T态(紧密，催化ATP生成)。质子流驱动γ亚基旋转，诱导β亚基构象改变，从而合成ATP。"},
        {id: "ch57_qa_11", chapter: "ch5_7", type: "qa", question: "Electron transport chain on inner mitochondrial membrane.", answer: "NADH → 复合体I → CoQ → 复合体III → Cyt c → 复合体IV → O2。\n复合体I/III/IV是质子泵，建立跨膜质子梯度。"},
        {id: "ch57_qa_12", chapter: "ch5_7", type: "qa", question: "Two stages of photosynthesis.", answer: "光反应（类囊体膜）：吸收光能，分解水，产生ATP、NADPH和O2；\n暗反应（基质）：利用ATP和NADPH将CO2固定并还原为碳水化合物（Calvin循环）。"},

        // ---------------- 第6章 蛋白质分选 ----------------
        {id: "ch6_term_1", chapter: "ch6", type: "term", question: "Protein Sorting（蛋白质分选）", answer: "指细胞中新合成的蛋白质被定向运输到特定细胞器或细胞部位的过程。"},
        {id: "ch6_term_2", chapter: "ch6", type: "term", question: "Signal peptide（信号肽）", answer: "位于蛋白质N端的一段短肽序列，用于引导蛋白质进入内质网进行翻译后或共翻译转运。"},
        {id: "ch6_term_3", chapter: "ch6", type: "term", question: "Signal recognition particle（SRP）", answer: "一种核糖核蛋白复合体，能识别信号肽并与核糖体结合，暂停翻译，引导其与内质网膜上的SRP受体结合。"},
        {id: "ch6_term_4", chapter: "ch6", type: "term", question: "Post-translational translocation（翻译后转运）", answer: "蛋白质在细胞质中完全合成后，再被转运到目标细胞器（如线粒体、叶绿体）的过程。"},
        {id: "ch6_term_5", chapter: "ch6", type: "term", question: "Co-translational translocation（共翻译转运）", answer: "蛋白质在核糖体上合成的同时，通过信号肽引导进入内质网腔或膜的过程。"},
        {id: "ch6_term_6", chapter: "ch6", type: "term", question: "Vesicular transport（囊泡运输）", answer: "细胞内通过囊泡将蛋白质、脂质等物质从一个区室运输到另一个区室的过程。"},
        {id: "ch6_mcq_1", chapter: "ch6", type: "mcq", question: "Which transport pathway is definitively associated with COPI-coated vesicles?", options: ["A. 质膜到胞内体", "B. 内质网到高尔基体", "C. 高尔基体到内质网", "D. 高尔基体到溶酶体"], correct: 2, answer: "C. Golgi to ER (逆向运输)"},
        {id: "ch6_qa_1", chapter: "ch6", type: "qa", question: "GPCR七次跨膜结构的形成与运输", answer: "形成机制：GPCR的七次跨膜结构是在内质网中通过跨膜结构域的疏水相互作用形成的。\n运输过程：GPCR经内质网合成后，通过囊泡运输至高尔基体进行修饰，最终由运输囊泡运送至质膜。"},
        {id: "ch6_qa_2", chapter: "ch6", type: "qa", question: "抗胰蛋白酶缺乏症的原因与实验设计", answer: "原因：单个氨基酸突变可能发生在信号肽或折叠关键区域，导致蛋白在内质网中错误折叠并被降解。\n实验设计：使用患者肝细胞，通过免疫荧光检测蛋白定位；使用蛋白酶体抑制剂观察蛋白是否恢复分泌。"},
        {id: "ch6_qa_3", chapter: "ch6", type: "qa", question: "激素蛋白体外合成实验分析", answer: "(a) 227aa产物含未切除的信号肽；\n(b) 加入SRP后暂停翻译，只合成70aa；\n(c) 加入微粒体(含ER膜)和DP后，信号肽被切除，蛋白正确加工为199aa，位于内质网腔中。"},
        {id: "ch6_qa_4", chapter: "ch6", type: "qa", question: "分泌蛋白的合成与运输途径", answer: "合成：在粗面ER上合成，信号肽引导进入ER腔；\n加工：在ER中折叠、糖基化；\n运输：经囊泡运输至高尔基体，进一步加工后，由分泌囊泡运送至细胞外。"},
        {id: "ch6_qa_5", chapter: "ch6", type: "qa", question: "细胞内囊泡运输概述 (类型与功能)", answer: "类型：\n- COPI：高尔基体→内质网\n- COPII：内质网→高尔基体\n- 网格蛋白：质膜/高尔基体↔内体/溶酶体\n功能：维持细胞器间物质交换、蛋白质修饰分选等。"},

        // ---------------- 第8章 细胞骨架 ----------------
        // 一、名词解释
        {id: "ch8_term_1", chapter: "ch8", type: "term", question: "Cytoskeleton (细胞骨架)", answer: "真核细胞内由蛋白质纤维构成的三维网络结构，包括微丝、微管和中间丝三类组分，对细胞形态维持、物质运输、细胞分裂、细胞运动等生命活动起关键支撑和调控作用。"},
        {id: "ch8_term_2", chapter: "ch8", type: "term", question: "Actin (肌动蛋白)", answer: "构成微丝的主要结构蛋白，分为单体（G-肌动蛋白）和聚合体（F-肌动蛋白）两种形式，广泛存在于真核细胞中，参与细胞骨架组装、细胞运动、胞质分裂等多种生理过程。"},
        {id: "ch8_term_3", chapter: "ch8", type: "term", question: "Microtubule Organizing Center (MTOC, 微管组织中心)", answer: "细胞内启动微管组装并决定微管极性的结构，真核细胞中常见的有中心体、基体等，其核心成分含γ-微管蛋白，可促进α/β微管蛋白二聚体聚合形成微管。"},
        {id: "ch8_term_4", chapter: "ch8", type: "term", question: "Myosin (肌球蛋白)", answer: "一类依赖于肌动蛋白的马达蛋白，具有ATP酶活性，能通过水解ATP提供能量，沿微丝定向运动，参与肌肉收缩、细胞内物质运输、细胞形态变化等过程。"},
        {id: "ch8_term_5", chapter: "ch8", type: "term", question: "Treadmilling of Microtubules (微管的踏车行为)", answer: "微管在体外组装时，其正极（β-微管蛋白端）持续添加α/β微管蛋白二聚体，而负极（α-微管蛋白端）持续丢失二聚体，当添加速率与丢失速率达到平衡时，微管长度保持不变但亚基持续流动的现象。"},

        // 二、填空题
        {id: "ch8_fill_1", chapter: "ch8", type: "fill", question: "细胞骨架主要包括 ________、________ 和 ________ 三种结构组分。", answer: "微丝 (微管); 微管 (Microtubules); 中间丝 (Intermediate filaments)"},
        {id: "ch8_fill_2", chapter: "ch8", type: "fill", question: "秋水仙素是作用于 ________，而细胞松弛素作用于 ________。", answer: "微管 (Microtubules); 微丝 (Microfilaments)"},
        {id: "ch8_fill_3", chapter: "ch8", type: "fill", question: "微丝的主要结构成分是 ________，在细胞内主要有 ________ 和 ________ 形式。", answer: "肌动蛋白 (Actin); 单体 (G-肌动蛋白); 聚合体 (F-肌动蛋白)"},
        {id: "ch8_fill_4", chapter: "ch8", type: "fill", question: "非肌细胞内的微丝结合蛋白有 ________、________、________ 和 ________ 等。", answer: "肌球蛋白; 凝溶胶蛋白; 丝束蛋白; 交联蛋白"},
        {id: "ch8_fill_5", chapter: "ch8", type: "fill", question: "在细胞内参与物质运输的马达蛋白有 ________、________ 和 ________。", answer: "驱动蛋白 (Kinesin); 动力蛋白 (Dynein); 肌球蛋白 (Myosin)"},
        {id: "ch8_fill_6", chapter: "ch8", type: "fill", question: "从结构上看，细胞内微管有 ________、________ 和 ________ 类型。", answer: "单管; 二联管; 三联管"},

        // 三、选择题
        {id: "ch8_mcq_1", chapter: "ch8", type: "mcq", question: "由微管组成的细胞表面的特化结构是（）", options: ["A. 伪足", "B. 鞭毛", "C. 微绒毛", "D. 膜泡"], correct: 1, answer: "B. 鞭毛 (微绒毛和伪足主要由微丝构成)"},
        {id: "ch8_mcq_2", chapter: "ch8", type: "mcq", question: "具有破坏微丝结构的特异性药物是（）", options: ["A. 秋水仙素", "B. 细胞松弛素", "C. 紫杉醇", "D. 鬼笔环肽"], correct: 1, answer: "B. 细胞松弛素 (秋水仙素/紫杉醇作用于微管，鬼笔环肽稳定微丝)"},
        {id: "ch8_mcq_3", chapter: "ch8", type: "mcq", question: "细胞皮层内凝胶与溶胶互变与下面哪个变化相关（）", options: ["A. 微管", "B. 中间丝", "C. 微丝", "D. 马达蛋白"], correct: 2, answer: "C. 微丝 (涉及微丝的交联状态变化)"},
        {id: "ch8_mcq_4", chapter: "ch8", type: "mcq", question: "参与微管组装的微管蛋白包含（）", options: ["A. α微管蛋白", "B. β微管蛋白", "C. γ微管蛋白", "D. 以上都是"], correct: 3, answer: "D. 以上都是 (α/β构成二聚体，γ参与成核)"},
        {id: "ch8_mcq_5", chapter: "ch8", type: "mcq", question: "核纤层蛋白被认为是一类特殊的蛋白结构，属于（）", options: ["A. 微管", "B. 微丝", "C. 中间丝", "D. 以上都不是"], correct: 2, answer: "C. 中间丝 (核纤层蛋白是V型中间丝)"},

        // 四、判断题
        {id: "ch8_tf_1", chapter: "ch8", type: "tf", question: "在动物细胞中，中心体是主要的微管组织中心。", correct: true, answer: "True (√)"},
        {id: "ch8_tf_2", chapter: "ch8", type: "tf", question: "微丝在结构上具有极性，具有裂缝的一端为负极，另一端为正极。", correct: false, answer: "False (×). 题目答案判定为错 (通常认为有ATP结合裂缝的一端是负极，但此处严格遵循题库答案×)"},
        {id: "ch8_tf_3", chapter: "ch8", type: "tf", question: "鬼笔环肽与微丝表面有强的亲和力，结合后能够阻止微丝的解聚。", correct: true, answer: "True (√)"},
        {id: "ch8_tf_4", chapter: "ch8", type: "tf", question: "通常具有α微管蛋白的端（负极）组装较慢，β微管蛋白的端（正极）组装较快。", correct: true, answer: "True (√)"},
        {id: "ch8_tf_5", chapter: "ch8", type: "tf", question: "中间丝的组成成分比微管和微丝复杂，可有6种主要类型。", correct: true, answer: "True (√)"},

        // 五、问答题
        {id: "ch8_qa_1", chapter: "ch8", type: "qa", question: "简述细胞骨架的生物学功能？", answer: "1. 维持细胞形态：为细胞提供机械支撑（如微丝维持扁平形态，中间丝抗牵拉）；\n2. 参与物质运输：马达蛋白沿微管或微丝运输囊泡、细胞器；\n3. 调控细胞分裂：纺锤体牵引染色体，收缩环介导胞质分裂；\n4. 介导细胞运动：如伪足延伸、鞭毛摆动；\n5. 参与信号传导：作为信号分子锚定位点。"},
        {id: "ch8_qa_2", chapter: "ch8", type: "qa", question: "微丝是如何组装的？举例说明非肌细胞内的微丝结合蛋白参与的细胞运动？", answer: "(1) 组装过程：G-肌动蛋白结合ATP形成活性单体 → 成核形成寡聚体 → 两端添加单体形成F-肌动蛋白（正极快于负极） → ATP水解后单体亲和力降低，达到动态平衡。\n(2) 举例：白细胞趋化运动——肌球蛋白推动微丝网络重组形成伪足；凝溶胶蛋白调控解聚与重组，实现定向迁移。"},
        {id: "ch8_qa_3", chapter: "ch8", type: "qa", question: "细胞骨架动态不稳定性（组装与去组装）与细胞生命活动过程有什么联系？", answer: "1. 细胞分裂：纺锤体微管的快速组装与解聚牵引染色体；微丝组装形成收缩环；\n2. 细胞运动：变形虫运动依赖前端微丝组装和后端解聚；\n3. 物质运输：微管动态重组为马达蛋白提供灵活轨道。"},
        {id: "ch8_qa_4", chapter: "ch8", type: "qa", question: "简述什么是驱动蛋白 (Kinesin)？说明其作用方式？", answer: "定义：一类依赖微管的马达蛋白，由重链（含ATP酶头部）和轻链（尾部）组成。\n作用方式：头部结合微管和ATP，ATP水解驱动构象改变，使蛋白沿微管正极移动；尾部结合囊泡或细胞器，完成物质的定向运输。"},

        // ---------------- 第9章 细胞核 (New) ----------------
        {id: "ch9_term_1", chapter: "ch9", type: "term", question: "Nuclear localization signal, NLS (核定位信号)", answer: "蛋白质中一段特定的氨基酸序列，用于指导蛋白质从细胞质转运到细胞核内。"},
        {id: "ch9_term_2", chapter: "ch9", type: "term", question: "Nuclear lamina (核纤层)", answer: "位于核膜内侧的纤维网状结构，由核纤层蛋白组成，为核膜提供机械支持并参与染色质组织。"},
        {id: "ch9_term_3", chapter: "ch9", type: "term", question: "Nucleosome (核小体)", answer: "染色质的基本结构单位，由约146bp的DNA缠绕在组蛋白八聚体核心上形成。"},
        {id: "ch9_term_4", chapter: "ch9", type: "term", question: "Constitutive/Facilitative heterochromatin (组成型/兼性异染色质)", answer: "组成型异染色质：始终处于凝缩状态，无转录活性；兼性异染色质：在某些条件下可转变为常染色质，具有潜在转录活性。"},
        {id: "ch9_term_5", chapter: "ch9", type: "term", question: "Nucleolar organizing region, NOR (核仁组织区)", answer: "含有rRNA基因的染色体区域，是核仁形成的部位。"},
        
        {id: "ch9_mcq_1", chapter: "ch9", type: "mcq", question: "Nucleosomes ( )", options: ["A. contain about 500 bp of DNA", "B. contain a core of histone proteins", "C. resemble a solenoid structure", "D. spontaneously form in vitro"], correct: 1, answer: "B. contain a core of histone proteins (组蛋白八聚体核心)。"},
        {id: "ch9_mcq_2", chapter: "ch9", type: "mcq", question: "A eukaryotic chromosome ( )", options: ["A. is also called a chromatid", "B. can be visualized during interphase", "C. contains DNA anchored to a protein scaffold", "D. contains many molecules of DNA"], correct: 2, answer: "C. contains DNA anchored to a protein scaffold (DNA锚定在蛋白骨架上)。"},
        {id: "ch9_mcq_3", chapter: "ch9", type: "mcq", question: "Which statement best characterizes the nuclear localization signal?", options: ["A. Small metabolite", "B. Hydrophobic stretch", "C. Rich in basic amino acids (Lys, Arg)", "D. Cleaved after transport"], correct: 2, answer: "C. NLS通常富含碱性氨基酸（赖氨酸、精氨酸）。"},
        {id: "ch9_mcq_4", chapter: "ch9", type: "mcq", question: "Histone H1 is necessary for ( )", options: ["A. formation of the nucleosome core", "B. the first level of chromatin packing", "C. DNA transcription", "D. chromatin packing into the 30 nm fiber"], correct: 3, answer: "D. 30nm纤维的形成需要H1组蛋白参与。"},
        {id: "ch9_mcq_5", chapter: "ch9", type: "mcq", question: "Lampbrush chromosomes are ( )", options: ["A. arrested in diplotene of meiosis I", "B. polytene chromosomes", "C. found in Drosophila", "D. transcriptionally inactive"], correct: 0, answer: "A. 灯刷染色体停滞在减数第一次分裂的双线期。"},
        {id: "ch9_mcq_6", chapter: "ch9", type: "mcq", question: "Polytene chromosomes are ( )", options: ["A. arrested in metaphase", "B. found in Drosophila salivary glands", "C. transcriptionally inactive", "D. unstable"], correct: 1, answer: "B. 多线染色体常见于果蝇唾液腺。"},

        {id: "ch9_tf_1", chapter: "ch9", type: "tf", question: "The nucleolus is a membrane-bound organelle.", correct: false, answer: "False (×). 核仁无膜结构。"},
        {id: "ch9_tf_2", chapter: "ch9", type: "tf", question: "The nuclear lamina is constructed from actin filaments.", correct: false, answer: "False (×). 核纤层由中间丝（核纤层蛋白）构成。"},
        {id: "ch9_tf_3", chapter: "ch9", type: "tf", question: "Exportin is a protein that directs RNA out of the nucleus.", correct: true, answer: "True (√). Exportin（核输出蛋白）介导RNA输出。"},
        {id: "ch9_tf_4", chapter: "ch9", type: "tf", question: "The nuclear pore complex (NPC) allows for the passive diffusion of small molecules.", correct: true, answer: "True (√). 小分子可被动扩散通过NPC。"},
        {id: "ch9_tf_5", chapter: "ch9", type: "tf", question: "Chromatin that remains compacted during interphase is called euchromatin.", correct: false, answer: "False (×). 间期凝缩的是异染色质(Heterochromatin)。"},
        {id: "ch9_tf_6", chapter: "ch9", type: "tf", question: "The Y chromosome remains condensed as a heterochromatic clump called a Barr body.", correct: false, answer: "False (×). 巴氏小体是失活的 X 染色体。"},
        {id: "ch9_tf_7", chapter: "ch9", type: "tf", question: "Cancer cells can express telomerase and overcome the end-replication problem.", correct: true, answer: "True (√). 癌细胞表达端粒酶。"},
        {id: "ch9_tf_8", chapter: "ch9", type: "tf", question: "Nucleosome core particles are 30 nm in diameter.", correct: false, answer: "False (×). 核小体核心颗粒直径约11nm，30nm是二级结构纤维。"},

        {id: "ch9_qa_1", chapter: "ch9", type: "qa", question: "Which experiments can be used to demonstrate the existence of nucleosomes?", answer: "1. 核酸酶消化实验：微球菌核酸酶处理染色质，DNA被切割成约200bp梯状条带；\n2. 电镜观察：直接观察到“串珠状”结构；\n3. X射线晶体衍射：揭示核心颗粒结构；\n4. 化学交联实验：证明组蛋白与DNA紧密结合。"},
        {id: "ch9_qa_2", chapter: "ch9", type: "qa", question: "解释女性色盲携带者视网膜中感光细胞分布异常的现象（巴氏小体/X染色体失活）。", answer: "这是X染色体随机失活造成的。女性有两条X染色体，胚胎发育早期每个细胞随机失活一条形成巴氏小体。若女性携带一个色盲突变基因，视网膜中部分细胞表达正常的X染色体（正常视觉），部分细胞表达突变的X染色体（色盲），导致感光细胞呈镶嵌分布，分辨率降低。"},

        // ---------------- 第11章 信号转导 (New) ----------------
        // 一、单选题 (Single Choice Questions)
        {id: "ch11_mcq_1", chapter: "ch11", type: "mcq", question: "Which of the following is not a cell surface receptor? (下列哪项不是细胞表面受体？)", options: ["A. G protein-coupled receptor", "B. Ion channel-coupled receptor", "C. Nuclear receptor", "D. Enzyme-linked receptor"], correct: 2, answer: "C. Nuclear receptor (核受体通常位于细胞内)"},
        {id: "ch11_mcq_2", chapter: "ch11", type: "mcq", question: "After a signaling molecule binds to its receptor, the first protein kinase activated is usually (信号分子与受体结合后，通常最先被激活的蛋白激酶是？)", options: ["A. Protein kinase A", "B. Protein kinase C", "C. Tyrosine protein kinase", "D. Serine/threonine protein kinase"], correct: 2, answer: "C. Tyrosine protein kinase (如RTK受体)"},
        {id: "ch11_mcq_3", chapter: "ch11", type: "mcq", question: "Which second messenger can activate protein kinase C? (哪种第二信使可以激活蛋白激酶C？)", options: ["A. cAMP", "B. cGMP", "C. IP3", "D. DAG"], correct: 3, answer: "D. DAG (二酰甘油)"},
        {id: "ch11_mcq_4", chapter: "ch11", type: "mcq", question: "The GTP-binding protein involved in intracellular signal transduction is (参与细胞内信号转导的GTP结合蛋白是？)", options: ["A. Ras protein", "B. Raf protein", "C. MEK protein", "D. ERK protein"], correct: 0, answer: "A. Ras protein"},
        {id: "ch11_mcq_5", chapter: "ch11", type: "mcq", question: "Which of the following pathways does NOT belong to the RTK-Ras signaling pathway? (下列哪条通路不属于RTK-Ras信号通路？)", options: ["A. MAPK pathway", "B. PI3K-Akt pathway", "C. JAK-STAT pathway", "D. PLC-γ pathway"], correct: 2, answer: "C. JAK-STAT pathway"},
        {id: "ch11_mcq_6", chapter: "ch11", type: "mcq", question: "The G protein that can increase intracellular cAMP levels is (能增加细胞内cAMP水平的G蛋白是？)", options: ["A. Gs", "B. Gi", "C. Gq", "D. G12"], correct: 0, answer: "A. Gs (Stimulatory G protein)"},
        {id: "ch11_mcq_7", chapter: "ch11", type: "mcq", question: "Which signaling molecule exerts its effects through intracellular receptors? (哪种信号分子通过胞内受体发挥作用？)", options: ["A. Insulin", "B. Growth factor", "C. Thyroid hormone", "D. Acetylcholine"], correct: 2, answer: "C. Thyroid hormone (甲状腺素)"},
        {id: "ch11_mcq_8", chapter: "ch11", type: "mcq", question: "During signal transduction, protein phosphorylation modification mainly occurs on (信号转导过程中，蛋白质磷酸化修饰主要发生在？)", options: ["A. Serine", "B. Threonine", "C. Tyrosine", "D. All of the above"], correct: 3, answer: "D. All of the above"},
        {id: "ch11_mcq_9", chapter: "ch11", type: "mcq", question: "Extracellular signal-regulated kinase (ERK) belongs to (胞外信号调节激酶ERK属于？)", options: ["A. Tyrosine protein kinase", "B. Serine/threonine protein kinase", "C. Phospholipase", "D. Guanylate cyclase"], correct: 1, answer: "B. Serine/threonine protein kinase (丝氨酸/苏氨酸蛋白激酶)"},
        {id: "ch11_mcq_10", chapter: "ch11", type: "mcq", question: "Which molecule can act as a second messenger to transmit signals? (哪种分子可以作为第二信使传递信号？)", options: ["A. Glucose", "B. Amino acid", "C. Ca²⁺", "D. Nucleic acid"], correct: 2, answer: "C. Ca²⁺ (钙离子)"},

        // 二、多选题 (Multiple Choice Questions - Multiple Answers)
        {id: "ch11_mcq_11", chapter: "ch11", type: "mcq", question: "(多选) The types of cell surface receptors include (细胞表面受体的类型包括)", options: ["A. G protein-coupled receptors", "B. Ion channel-coupled receptors", "C. Enzyme-linked receptors", "D. Nuclear receptors"], correct: 0, answer: "A, B, C (Nuclear receptors are intracellular)"},
        {id: "ch11_mcq_12", chapter: "ch11", type: "mcq", question: "(多选) Which of the following are second messengers? (下列哪些是第二信使？)", options: ["A. cAMP", "B. cGMP", "C. IP3", "D. DAG", "E. Ca²⁺"], correct: 0, answer: "A, B, C, D, E (全部都是)"},
        {id: "ch11_mcq_13", chapter: "ch11", type: "mcq", question: "(多选) Molecules involved in the RTK-Ras signaling pathway include (参与RTK-Ras信号通路的分子包括)", options: ["A. RTK", "B. Ras protein", "C. Raf protein", "D. MEK protein", "E. ERK protein"], correct: 0, answer: "A, B, C, D, E"},
        {id: "ch11_mcq_14", chapter: "ch11", type: "mcq", question: "(多选) Signaling pathways mediated by G protein-coupled receptors include (G蛋白偶联受体介导的信号通路包括)", options: ["A. cAMP signaling pathway", "B. IP3/DAG signaling pathway", "C. MAPK signaling pathway", "D. JAK-STAT signaling pathway"], correct: 0, answer: "A, B"},
        {id: "ch11_mcq_15", chapter: "ch11", type: "mcq", question: "(多选) Which signaling molecules can regulate cell growth, proliferation, and differentiation? (哪些信号分子可以调节细胞生长、增殖和分化？)", options: ["A. Growth factors", "B. Cytokines", "C. Hormones", "D. Neurotransmitters"], correct: 0, answer: "A, B, C"},
        {id: "ch11_mcq_16", chapter: "ch11", type: "mcq", question: "(多选) The modes of protein-protein interaction involved in signal transduction include (信号转导中涉及的蛋白质-蛋白质相互作用模式包括)", options: ["A. Protein-protein interaction", "B. Protein-nucleic acid interaction", "C. Protein-small molecule interaction", "D. Protein-lipid interaction"], correct: 0, answer: "A, B, C, D"},
        {id: "ch11_mcq_17", chapter: "ch11", type: "mcq", question: "(多选) Which kinases are involved in intracellular signal transduction? (哪些激酶参与细胞内信号转导？)", options: ["A. Protein kinase A", "B. Protein kinase C", "C. Tyrosine protein kinase", "D. Serine/threonine protein kinase"], correct: 0, answer: "A, B, C, D"},
        {id: "ch11_mcq_18", chapter: "ch11", type: "mcq", question: "(多选) Molecules that can bind to G proteins include (能与G蛋白结合的分子包括)", options: ["A. GDP", "B. GTP", "C. Ligand-receptor complex", "D. Effector protein"], correct: 0, answer: "A, B (G蛋白结合GDP或GTP)"},
        {id: "ch11_mcq_19", chapter: "ch11", type: "mcq", question: "(多选) The characteristics of intracellular signal transduction networks include (细胞内信号转导网络的特征包括)", options: ["A. High complexity", "B. Extensive crosstalk", "C. Precise regulatory mechanisms", "D. Specificity of signaling molecules"], correct: 0, answer: "A, B, C, D"},
        {id: "ch11_mcq_20", chapter: "ch11", type: "mcq", question: "(多选) Which signaling pathways are related to cell survival and apoptosis? (哪些信号通路与细胞存活和凋亡相关？)", options: ["A. PI3K-Akt signaling pathway", "B. MAPK signaling pathway", "C. JAK-STAT signaling pathway", "D. TGF-β signaling pathway"], correct: 0, answer: "A, B"},

        // 三、判断题 (True/False Questions)
        {id: "ch11_tf_1", chapter: "ch11", type: "tf", question: "All signaling molecules must act through cell surface receptors. (所有信号分子都必须通过细胞表面受体发挥作用。)", correct: false, answer: "False (×). 也有胞内受体（如类固醇激素受体）。"},
        {id: "ch11_tf_2", chapter: "ch11", type: "tf", question: "Second messengers play a role in amplifying signals during intracellular signal transduction. (第二信使在细胞内信号转导中起信号放大作用。)", correct: true, answer: "True (√)"},
        {id: "ch11_tf_3", chapter: "ch11", type: "tf", question: "After activation of G protein-coupled receptors, the α subunit dissociates from the βγ subunits. (G蛋白偶联受体激活后，α亚基与βγ亚基分离。)", correct: true, answer: "True (√)"},
        {id: "ch11_tf_4", chapter: "ch11", type: "tf", question: "In the RTK-Ras signaling pathway, Ras protein has GTPase activity. (在RTK-Ras信号通路中，Ras蛋白具有GTP酶活性。)", correct: true, answer: "True (√)"},
        {id: "ch11_tf_5", chapter: "ch11", type: "tf", question: "Intracellular signal transduction pathways are linear and do not interfere with each other. (细胞内信号转导通路是线性的且互不干扰。)", correct: false, answer: "False (×). 通路间存在广泛的串扰（Crosstalk）。"},
        {id: "ch11_tf_6", chapter: "ch11", type: "tf", question: "The binding of signaling molecules to receptors is highly specific. (信号分子与受体的结合具有高度特异性。)", correct: true, answer: "True (√)"},
        {id: "ch11_tf_7", chapter: "ch11", type: "tf", question: "In the cAMP signaling pathway, protein kinase A can phosphorylate a variety of protein substrates. (在cAMP信号通路中，蛋白激酶A可以磷酸化多种蛋白底物。)", correct: true, answer: "True (√)"},
        {id: "ch11_tf_8", chapter: "ch11", type: "tf", question: "Activated nuclear receptors can directly regulate gene transcription. (激活的核受体可以直接调控基因转录。)", correct: true, answer: "True (√)"},
        {id: "ch11_tf_9", chapter: "ch11", type: "tf", question: "During signal transduction, protein phosphorylation and dephosphorylation are reversible. (在信号转导过程中，蛋白质磷酸化和去磷酸化是可逆的。)", correct: true, answer: "True (√)"},
        {id: "ch11_tf_10", chapter: "ch11", type: "tf", question: "Different cells may have different responses to the same signaling molecule. (不同细胞对同一信号分子可能产生不同的反应。)", correct: true, answer: "True (√)"},

        // 四、问答与论述题 (Short Answer & Discussion Questions)
        {id: "ch11_qa_1", chapter: "ch11", type: "qa", question: "Briefly describe the main process of the cAMP signaling pathway mediated by G protein-coupled receptors.", answer: "1. 信号分子与G蛋白偶联受体结合，引起受体构象变化；\n2. 受体激活G蛋白（Gs），Gα亚基与GDP解离，结合GTP；\n3. Gα-GTP与Gβγ分离，激活腺苷酸环化酶（AC）；\n4. AC催化ATP生成cAMP，提高细胞内cAMP水平；\n5. cAMP激活蛋白激酶A（PKA）；\n6. PKA磷酸化下游靶蛋白，调节细胞代谢、基因表达等生理过程；\n7. 信号终止：Gα亚基的GTP酶活性水解GTP为GDP，Gα-GDP与Gβγ重新结合。"},
        {id: "ch11_qa_2", chapter: "ch11", type: "qa", question: "Explain how the RTK-Ras signaling pathway regulates cell growth and proliferation.", answer: "1. 生长因子与受体酪氨酸激酶（RTK）结合，引起受体二聚化；\n2. RTK自磷酸化，为接头蛋白（如Grb2）提供结合位点；\n3. Grb2-SOS复合物募集到膜上，激活Ras蛋白（Ras-GDP→Ras-GTP）；\n4. 活化的Ras激活Raf（MAPKKK）；\n5. Raf磷酸化激活MEK（MAPKK）；\n6. MEK磷酸化激活ERK（MAPK）；\n7. ERK进入细胞核，磷酸化转录因子（如Elk-1、c-Fos、c-Myc等）；\n8. 这些转录因子调控细胞周期蛋白、生长相关基因的表达；\n9. 最终促进细胞周期进展、DNA合成和细胞分裂。"},
        {id: "ch11_qa_3", chapter: "ch11", type: "qa", question: "Briefly describe the significance of protein phosphorylation modification during signal transduction.", answer: "1. 信号放大：一个激酶可以磷酸化多个底物，实现信号级联放大；\n2. 快速响应：磷酸化和去磷酸化过程迅速，适合快速信号传递；\n3. 可逆调节：磷酸化是可逆过程，便于信号的开启和关闭；\n4. 多功能性：通过磷酸化不同位点，可以调节蛋白质的活性、定位、稳定性等；\n5. 整合信号：不同信号通路可以通过磷酸化同一蛋白质的不同位点进行整合；\n6. 特异性：特定的激酶识别特定的底物序列，保证信号转导的特异性；\n7. 调控网络：形成复杂的磷酸化调控网络，实现精细的细胞功能调控。"},
        {id: "ch11_qa_4", chapter: "ch11", type: "qa", question: "Discuss the relationship between abnormal signaling pathways and the occurrence and development of diseases.", answer: "1. 癌症：\n• RTK-Ras-MAPK通路过度激活：促进细胞增殖，抑制凋亡；\n• PI3K-Akt通路异常：增强细胞生存能力，促进肿瘤发生；\n• p53信号通路失活：丧失肿瘤抑制作用；\n• Wnt/β-catenin通路异常：促进肿瘤干细胞特性；\n2. 代谢性疾病：\n• 胰岛素信号通路障碍：导致2型糖尿病；\n• 瘦素信号通路异常：与肥胖相关；\n3. 心血管疾病：\n• GPCR信号通路异常：与高血压、心力衰竭相关；\n• TGF-β信号通路异常：参与动脉粥样硬化；\n4. 神经退行性疾病：\n• 神经营养因子信号通路障碍：与阿尔茨海默病、帕金森病相关；\n5. 自身免疫性疾病：\n• JAK-STAT信号通路异常：与类风湿关节炎、炎症性肠病相关；\n6. 发育性疾病：\n• Hedgehog、Notch等发育信号通路异常：导致先天性畸形。\n\n治疗意义：针对异常信号通路的靶向药物已成为现代药物研发的重要方向。"},

       // ---------------- 第12章 细胞周期与细胞分裂 ----------------
        // 一、名词解释
        {id: "ch12_term_1", chapter: "ch12", type: "term", question: "Cell Cycle (细胞周期)", answer: "连续分裂的细胞从一次有丝分裂结束开始，到下一次有丝分裂结束所经历的全过程，包括G₁期、S期、G₂期和M期四个连续阶段，是细胞增殖的核心过程。"},
        {id: "ch12_term_2", chapter: "ch12", type: "term", question: "Meiosis (减数分裂)", answer: "真核生物生殖细胞形成过程中发生的特殊分裂方式，细胞仅进行一次DNA复制，随后连续进行两次分裂，最终产生染色体数目减半（n）的配子，为有性生殖的遗传多样性提供基础。"},
        {id: "ch12_term_3", chapter: "ch12", type: "term", question: "Spindle Apparatus (纺锤体)", answer: "细胞分裂（有丝分裂和减数分裂）过程中形成的临时性细胞骨架结构，主要由微管、马达蛋白和其他相关蛋白组成，功能是牵引染色体向细胞两极移动，确保遗传物质均匀分配。"},
        {id: "ch12_term_4", chapter: "ch12", type: "term", question: "Synaptonemal Complex, SC (联会复合体)", answer: "减数分裂偶线期同源染色体联会时形成的蛋白质复合结构，呈梯子状，由侧生成分、中央成分和连接丝组成，可稳定同源染色体间的配对，为同源染色体片段交换（交叉互换）提供结构基础。"},
        {id: "ch12_term_5", chapter: "ch12", type: "term", question: "Chromosome Alignment (染色体整列)", answer: "细胞分裂前中期，染色体在纺锤体微管的作用下，逐渐向细胞赤道面（中期板）移动并排列整齐的过程，是染色体均匀分离的前提。"},
        {id: "ch12_term_6", chapter: "ch12", type: "term", question: "G₀ Phase Cell (G₀期细胞)", answer: "又称静止期细胞，指脱离细胞周期、暂时不进行分裂，但在适宜刺激下可重新进入细胞周期（G₁期）恢复分裂能力的细胞，如肝细胞、神经干细胞等。"},

        // 二、填空题
        {id: "ch12_fill_1", chapter: "ch12", type: "fill", question: "一个细胞周期可人为划分为4个时相为 ________、________、________ 和 ________。", answer: "G₁期; S期; G₂期; M期"},
        {id: "ch12_fill_2", chapter: "ch12", type: "fill", question: "按照细胞分裂的潜能，可将细胞群体分为 ________、________ 和 ________。", answer: "全能性细胞; 多能性细胞; 单能性细胞（或终末分化细胞）"},
        {id: "ch12_fill_3", chapter: "ch12", type: "fill", question: "有丝分裂的前中期三个标志性的事件 ________、________ 和 ________。", answer: "核膜崩解; 核仁消失; 染色体整列开始（或纺锤体与染色体结合）"},
        {id: "ch12_fill_4", chapter: "ch12", type: "fill", question: "关于染色体能够排在细胞赤道面上的两种学说是 ________ 和 ________。", answer: "牵拉假说; 外推假说"},
        {id: "ch12_fill_5", chapter: "ch12", type: "fill", question: "按照减数分裂所发生的阶段不同，可将减数分裂区分为 ________、________ 和 ________ 三种类型。", answer: "合子减数分裂（始端减数分裂）; 孢子减数分裂（中间减数分裂）; 配子减数分裂（终端减数分裂）"},

        // 三、选择题
        {id: "ch12_mcq_1", chapter: "ch12", type: "mcq", question: "细胞中DNA量开始增加的时期发生在（）", options: ["A. M期", "B. G₁期", "C. G₂期", "D. S期"], correct: 3, answer: "D. S期 (DNA复制期)"},
        {id: "ch12_mcq_2", chapter: "ch12", type: "mcq", question: "动物细胞的有丝分裂器包括下列微管组分是（）", options: ["A. 星体微管", "B. 染色体动力微管", "C. 极间微管", "D. 以上都是"], correct: 3, answer: "D. 以上都是"},
        {id: "ch12_mcq_3", chapter: "ch12", type: "mcq", question: "减数分裂中同源染色体联会发生在那个时期？（）", options: ["A. 细线期", "B. 偶线期", "C. 粗线期", "D. 双线期"], correct: 1, answer: "B. 偶线期"},
        {id: "ch12_mcq_4", chapter: "ch12", type: "mcq", question: "有丝分裂前期末核膜崩解和细胞分裂末期核膜重新构建，与下列哪种蛋白的化学修饰相关？（）", options: ["A. 核纤层蛋白", "B. 微管蛋白", "C. H1组蛋白", "D. 核仁蛋白"], correct: 0, answer: "A. 核纤层蛋白 (磷酸化导致崩解，去磷酸化导致重建)"},
        {id: "ch12_mcq_5", chapter: "ch12", type: "mcq", question: "在细胞周期中，包括了哪些检查点？（）", options: ["A. G₁期检查点", "B. S期检查点", "C. G₂期检查点", "D. 以上都是"], correct: 3, answer: "D. 以上都是"},

        // 四、判断题
        {id: "ch12_tf_1", chapter: "ch12", type: "tf", question: "对于高等生物体的细胞，细胞周期的长短主要差别取决于G₁期。", correct: true, answer: "True (√)"},
        {id: "ch12_tf_2", chapter: "ch12", type: "tf", question: "高等植物细胞不含中心体，但在细胞分裂时可以组成组装纺锤体。", correct: true, answer: "True (√)"},
        {id: "ch12_tf_3", chapter: "ch12", type: "tf", question: "在整个细胞分裂过程中，细胞骨架是核分裂和胞质分裂的主要执行者。", correct: true, answer: "True (√)"},
        {id: "ch12_tf_4", chapter: "ch12", type: "tf", question: "核纤层蛋白是有丝分裂促进因子（MPF）的直接作用底物。", correct: true, answer: "True (√)"},
        {id: "ch12_tf_5", chapter: "ch12", type: "tf", question: "减数分裂最主要的特征是，细胞仅进行了一次DNA复制，随后细胞连续两次分裂。", correct: true, answer: "True (√)"},

        // 五、问答题
        {id: "ch12_qa_1", chapter: "ch12", type: "qa", question: "简述细胞周期中各时期的生化事件？", answer: "1. G₁期：细胞体积增大，合成RNA、蛋白质（如DNA聚合酶、cyclin等）和糖类、脂质等，为DNA复制做物质和能量准备；同时进行细胞周期检查点（限制点）调控，决定细胞是否进入S期。\n2. S期：DNA复制（从2n→4n），同时合成组蛋白、非组蛋白等染色体相关蛋白，确保新合成的DNA与蛋白质组装形成染色质；此外，中心体也完成复制（动物细胞）。\n3. G₂期：继续合成RNA和蛋白质（如纺锤体相关蛋白、MPF组分），细胞体积进一步增大；检查DNA复制是否完整、是否存在损伤，若存在异常则修复，确保细胞进入M期的准备充分。\n4. M期：即分裂期，包括核分裂（前、中、后、末四个阶段）和胞质分裂：前期染色体凝缩、核膜核仁消失、纺锤体形成；中期染色体整列于赤道面；后期姐妹染色单体分离，向细胞两极移动；末期染色体解聚、核膜核仁重建，同时通过收缩环（动物）或细胞板（植物）完成胞质分裂，形成两个子细胞。"},
        {id: "ch12_qa_2", chapter: "ch12", type: "qa", question: "简述减数分裂的过程并说明减数分裂有什么生物学意义？", answer: "(1) 过程：减数分裂分为减数第一次分裂（减Ⅰ）和减数第二次分裂（减Ⅱ），两次分裂间通常有短暂的间期（无DNA复制）。\n① 减Ⅰ：前期Ⅰ（细线期：染色体凝缩；偶线期：同源染色体联会；粗线期：交叉互换；双线期：联会解体；终变期：核膜消失）；中期Ⅰ：同源染色体对排列于赤道面；后期Ⅰ：同源染色体分离（染色体数目减半）；末期Ⅰ：形成两个子细胞（n）。\n② 减Ⅱ：过程与有丝分裂相似，前期Ⅱ染色体凝缩、纺锤体形成；中期Ⅱ染色体整列；后期Ⅱ姐妹染色单体分离；末期Ⅱ形成四个子细胞（n）。\n(2) 生物学意义：\n① 使配子染色体数目减半，受精后恢复亲代染色体数目（2n），维持物种遗传稳定性；\n② 同源染色体联会时的交叉互换及非同源染色体自由组合，产生遗传多样性，为生物进化提供原材料。"},
        {id: "ch12_qa_3", chapter: "ch12", type: "qa", question: "简要说明细胞周期同步化的概念和方法？", answer: "(1) 概念：指通过人工干预，使细胞群体中大多数细胞处于细胞周期的同一时期，便于研究细胞周期特定阶段的生化事件、基因表达或药物作用机制。\n(2) 方法：\n① 化学同步化法：DNA合成抑制剂（如羟基脲）阻断S期，去除后同步进入后续时期；秋水仙素类抑制纺锤体组装，实现M期同步化；cyclin依赖性激酶抑制剂特异性阻断检查点。\n② 物理同步化法：离心淘洗法根据细胞密度分离；血清饥饿法使细胞停滞于G₀/G₁期，恢复血清后同步进入周期。"},
        {id: "ch12_qa_4", chapter: "ch12", type: "qa", question: "试述动粒的结构与功能？", answer: "(1) 结构：动粒是位于染色体着丝粒两侧的蛋白质复合体，由内向外分三层：内层与着丝粒染色质结合（含CENP-A）；中层为核心结构（含CENP-B、CENP-C）；外层含微管结合蛋白（如Ndc80复合体），可与纺锤体微管结合。\n(2) 功能：\n① 连接染色体与纺锤体微管，是染色体分离的关键结构；\n② 作为M期检查点（纺锤体组装检查点）的信号传导位点，未正确结合微管时阻止细胞进入后期，确保染色体均匀分配。"},
        {id: "ch12_qa_5", chapter: "ch12", type: "qa", question: "试比较有丝分裂与减数分裂的异同点？", answer: "(1) 相同点：\n① 均为真核细胞分裂方式，核心过程涉及染色体凝缩、纺锤体形成、染色体分离和胞质分裂；\n② 分裂前均进行一次DNA复制（S期）；\n③ 均依赖细胞骨架和相关蛋白完成分裂。\n(2) 不同点：\n① 分裂目的：有丝分裂增加细胞数量（维持遗传稳定）；减数分裂产生配子（实现遗传多样性）。\n② 分裂次数：有丝分裂1次；减数分裂2次（DNA复制1次）。\n③ 同源染色体行为：有丝分裂无联会和交叉互换；减数分裂减Ⅰ前期联会并交叉互换。\n④ 染色体数目：有丝分裂子细胞与亲代相同（2n）；减数分裂子细胞减半（n）。\n⑤ 子细胞数量：有丝分裂产生2个子细胞；减数分裂产生4个子细胞。\n⑥ 遗传多样性：有丝分裂无新重组；减数分裂产生遗传多样性。"},

// ---------------- 第13章 细胞增殖调控与癌细胞 ----------------
        // 一、名词解释
        {id: "ch13_term_1", chapter: "ch13", type: "term", question: "Prematurely Condensed Chromosomes (PCC, 早熟凝缩染色体)", answer: "间期细胞与M期细胞融合后，间期染色质在MPF作用下提前凝缩形成的可见染色体结构，可用于细胞周期阶段判定。"},
        {id: "ch13_term_2", chapter: "ch13", type: "term", question: "Cyclin (周期蛋白)", answer: "细胞周期中周期性合成与降解的调节蛋白，与CDK结合并激活其激酶活性，推动时相转换。"},
        {id: "ch13_term_3", chapter: "ch13", type: "term", question: "MPF (Maturation-promoting factor / M-phase-promoting factor)", answer: "由Cyclin B与Cdk1组成的异源二聚体蛋白激酶，触发G2/M转换及有丝分裂事件。"},
        {id: "ch13_term_4", chapter: "ch13", type: "term", question: "Tumor cells (肿瘤细胞)", answer: "在增殖调控失常、基因组不稳定等基础上获得无限增殖、去分化、侵袭转移等恶性表型的细胞。"},
        {id: "ch13_term_5", chapter: "ch13", type: "term", question: "Proto-oncogene (原癌基因)", answer: "正常细胞内参与生长信号转导、转录、周期推进等基因，突变或表达失控后可转化为致癌的oncogene。"},

        // 二、填空题
        {id: "ch13_fill_1", chapter: "ch13", type: "fill", question: "MPF主要调控细胞周期中 ________ 期向 ________ 期转换，MPF含有两个亚单位，其中 ________ 为调节亚基，________ 为其催化亚基。", answer: "G2; M; Cyclin B; Cdk1"},
        {id: "ch13_fill_2", chapter: "ch13", type: "fill", question: "周期蛋白包括 ________、________、________ 三部分结构。", answer: "周期蛋白框; 降解盒; 亚细胞定位信号"},
        {id: "ch13_fill_3", chapter: "ch13", type: "fill", question: "Cdk1可使多种底物蛋白磷酸化，其中包括 ________、________、________ 等。", answer: "核纤层蛋白; 组蛋白 H1; 微管相关蛋白"},
        {id: "ch13_fill_4", chapter: "ch13", type: "fill", question: "DNA复制检查点主要包括两种： ________ 和 ________。", answer: "复制起始检查点（G1/S）; 复制中/完整性检查点（S期内）"},
        {id: "ch13_fill_5", chapter: "ch13", type: "fill", question: "在分子水平探索肿瘤发生的遗传基础，主要涉及的基因是 ________ 和 ________。", answer: "原癌基因; 抑癌基因"},

        // 三、选择题
        {id: "ch13_mcq_1", chapter: "ch13", type: "mcq", question: "G2/M期的转化主要与哪个Cdk分子相关（）", options: ["A. Cdk1", "B. Cdk2", "C. Cdk4", "D. Cdk6"], correct: 0, answer: "A. Cdk1"},
        {id: "ch13_mcq_2", chapter: "ch13", type: "mcq", question: "有丝分裂中后期的转换下面哪个分子活性是最关键的（）", options: ["A. 周期蛋白", "B. MPF", "C. Mcm", "D. APC"], correct: 3, answer: "D. APC"},
        {id: "ch13_mcq_3", chapter: "ch13", type: "mcq", question: "不同时期的间期细胞与M期细胞融合，可产生PCC的形态是（）", options: ["A. 细线状", "B. 双线状", "C. 粉末状", "D. 以上都是"], correct: 3, answer: "D. 以上都是"},
        {id: "ch13_mcq_4", chapter: "ch13", type: "mcq", question: "抑癌基因的作用是（）", options: ["A. 抑制癌基因的表达", "B. 编码细胞生长调节因子", "C. 编码抑制癌基因的产物", "D. 编码生长因子"], correct: 2, answer: "C. 编码抑制癌基因的产物"},
        {id: "ch13_mcq_5", chapter: "ch13", type: "mcq", question: "关于肿瘤细胞在增殖过程中的特征，下列说法不正确的是（）", options: ["A. 具有恶性增殖和侵袭转移的能力", "B. 具有无限增殖的趋势", "C. 呈现细胞去分化的特性", "D. 细胞接触依赖性抑制依然存在"], correct: 3, answer: "D. 细胞接触依赖性抑制依然存在 (正确应为丧失接触抑制)"},

        // 四、判断题
        {id: "ch13_tf_1", chapter: "ch13", type: "tf", question: "在DNA复制准备阶段尚未完成之前，DNA不能起始复制。", correct: true, answer: "True (√)"},
        {id: "ch13_tf_2", chapter: "ch13", type: "tf", question: "MPF是一种蛋白激酶。", correct: true, answer: "True (√)"},
        {id: "ch13_tf_3", chapter: "ch13", type: "tf", question: "CDK分子中具有PSTAIRE序列，此序列与周期蛋白的结合相关。", correct: true, answer: "True (√)"},
        {id: "ch13_tf_4", chapter: "ch13", type: "tf", question: "细胞周期中期向后期转化依赖于APC和Cdc20。", correct: true, answer: "True (√)"},
        {id: "ch13_tf_5", chapter: "ch13", type: "tf", question: "DNA复制执照因子的主要成分是Mcm蛋白。", correct: true, answer: "True (√)"},

        // 五、问答题
        {id: "ch13_qa_1", chapter: "ch13", type: "qa", question: "举例说明CDK在细胞周期中是如何执行调节功能的？", answer: "Cdk1-Cyclin B复合物（MPF）在G2晚期形成，磷酸化核纤层蛋白导致核膜破裂，磷酸化微管相关蛋白促进纺锤体组装；Cdk2-Cyclin E在G1/S边界磷酸化Rb蛋白，释放E2F转录因子，启动DNA复制相关基因表达，从而驱动G1/S转换。"},
        {id: "ch13_qa_2", chapter: "ch13", type: "qa", question: "癌细胞的基本特征是什么？简单说明癌症的发生与癌基因和抑癌基因的关系？", answer: "基本特征：①无限增殖能力；②逃避凋亡；③基因组不稳定；④侵袭与转移；⑤去分化；⑥失去接触抑制。\n关系：原癌基因突变/扩增/易位后成为癌基因，持续激活生长信号；抑癌基因（如p53、Rb）失活后丧失对周期的刹车作用，两者协同导致细胞增殖失控，最终形成肿瘤。"},
    ];
