const READ_SELECT_LEVELS = [
  {
    difficulty: 1,
    real: [
      // Existing 60 (A2 Everyday Basic)
      'airport', 'balance', 'battery', 'bedroom', 'bicycle', 'blanket',
      'breakfast', 'brother', 'calendar', 'century', 'chicken', 'climate',
      'clothes', 'college', 'comfort', 'company', 'concert', 'country',
      'culture', 'deliver', 'diamond', 'evening', 'example', 'factory',
      'festival', 'gallery', 'garbage', 'garden', 'grocery', 'history',
      'holiday', 'hospital', 'journey', 'kitchen', 'lantern', 'library',
      'luggage', 'machine', 'message', 'morning', 'mountain', 'neighbor',
      'package', 'patient', 'picture', 'present', 'problem', 'promise',
      'quarter', 'respect', 'schedule', 'science', 'station', 'student',
      'subject', 'teacher', 'traffic', 'umbrella', 'village', 'weather',
      // New 60 (A2 Everyday Basic)
      'address', 'afternoon', 'animal', 'answer', 'apartment', 'arrival',
      'autumn', 'bakery', 'banana', 'basket', 'beach', 'beauty',
      'between', 'birthday', 'bottle', 'branch', 'bridge', 'bucket',
      'building', 'button', 'camera', 'candle', 'capital', 'carpet',
      'carrot', 'ceiling', 'center', 'cereal', 'channel', 'chapter',
      'cheese', 'cinema', 'circle', 'classic', 'classroom', 'cleaner',
      'corner', 'cotton', 'cousin', 'cupboard', 'curtain', 'customer',
      'daughter', 'dentist', 'desert', 'dessert', 'dictionary', 'dinner',
      'distance', 'doctor', 'dollar', 'drawing', 'driver', 'engine',
      'envelope', 'exercise', 'family', 'farmer', 'feather', 'finger'
    ],
    fake: [
      // Existing 60
      'incredient', 'mistraveling', 'confusation', 'unhelpish', 'believation', 'friendlessity',
      'misrememberful', 'happyment', 'carefullyness', 'studyness', 'explaination', 'thinkment',
      'travelment', 'readation', 'playness', 'talkment', 'adventury', 'balancity',
      'comfortation', 'deliverment', 'examplish', 'festivality', 'genuinenessy', 'horizonful',
      'journeyment', 'kitchenly', 'lanternize', 'messagify', 'naturalment', 'patientive',
      'quarterish', 'respectation', 'plinter', 'flomber', 'trindle', 'spolish',
      'drankle', 'stovely', 'snorpel', 'blimber', 'grindle', 'fropper',
      'climberish', 'branket', 'chindle', 'skalper', 'vondle', 'twindle',
      'slomber', 'prindle', 'morkish', 'brentle', 'flander', 'glintry',
      'shambley', 'trobble', 'wimpley', 'crumbley', 'dramble', 'sprentle',
      // New 60
      'walkment', 'sleepness', 'eatation', 'drinkify', 'smilefuly', 'teachness',
      'writement', 'listenful', 'singation', 'danceness', 'cookment', 'cleanify',
      'shopness', 'workment', 'learnment', 'watchify', 'jumpness', 'swimment',
      'runation', 'sitment', 'standify', 'laughness', 'cryment', 'waitation',
      'openify', 'closenessy', 'startness', 'stopment', 'helpation', 'lovement',
      'brinkle', 'clomper', 'drendle', 'frasket', 'glomper', 'hundle',
      'jampel', 'klinder', 'mundle', 'nasket', 'pindle', 'quamble',
      'rindle', 'snumble', 'trasket', 'vumble', 'waskel', 'zindle',
      'blasket', 'crandle', 'dribblet', 'flimple', 'grasket', 'kramble',
      'plasket', 'skindle', 'sprandle', 'thrimble', 'twasket', 'whindle'
    ]
  },
  {
    difficulty: 2,
    real: [
      // Existing 60 (B1 Intermediate Practical)
      'abundant', 'accurate', 'achieve', 'adequate', 'adjacent', 'adventure',
      'allocate', 'article', 'average', 'benefit', 'capture', 'celebrate',
      'challenge', 'compare', 'compromise', 'confirm', 'connect', 'consequence',
      'consider', 'contain', 'curiosity', 'decision', 'decline', 'describe',
      'develop', 'discover', 'display', 'distinct', 'economy', 'emerge',
      'encourage', 'exchange', 'explain', 'explore', 'familiar', 'feature',
      'flexible', 'generate', 'gradual', 'grateful', 'harvest', 'hesitate',
      'improve', 'include', 'increase', 'inspire', 'involve', 'justice',
      'maintain', 'measure', 'moderate', 'natural', 'observe', 'ordinary',
      'organize', 'perform', 'persuade', 'predict', 'prepare', 'prevent',
      // New 60 (B1 Intermediate Practical)
      'ability', 'absurd', 'accept', 'access', 'account', 'active',
      'actual', 'adapt', 'adjust', 'admit', 'adopt', 'advance',
      'advice', 'affect', 'afford', 'agency', 'agree', 'allow',
      'almost', 'amount', 'annual', 'appeal', 'appear', 'apply',
      'arrange', 'arrive', 'assist', 'assume', 'attach', 'attempt',
      'attend', 'attract', 'author', 'avoid', 'award', 'aware',
      'barrier', 'behave', 'belief', 'belong', 'beyond', 'border',
      'borrow', 'bother', 'brief', 'budget', 'burden', 'capable',
      'career', 'caution', 'central', 'certain', 'charity', 'choice',
      'citizen', 'claim', 'clarify', 'collect', 'combine', 'compact'
    ],
    fake: [
      // Existing 60
      'untrastive', 'relimination', 'flimbering', 'dispartment', 'explanory', 'tranquilityness',
      'adjacenceful', 'compenstate', 'reluctation', 'abundanize', 'persuadation', 'moderatelyness',
      'strategiful', 'hesitatious', 'accuratement', 'consequate', 'achievent', 'benefitical',
      'capturization', 'declinement', 'emergify', 'flexiblenessly', 'gradualment', 'harvestive',
      'inspirate', 'justicely', 'maintaination', 'observify', 'predictment', 'recoverance',
      'squeezation', 'whisperment', 'comparify', 'confirmish', 'connectation', 'considerful',
      'describement', 'developify', 'displayment', 'economish', 'encouragify', 'exchangive',
      'explorish', 'featurize', 'generatish', 'improvation', 'includement', 'increasify',
      'involvementy', 'measurize', 'observate', 'organizify', 'performish', 'preparate',
      'preventify', 'providation', 'replacify', 'requirment', 'suggestiveful', 'supportation',
      // New 60
      'acceptory', 'accessiveful', 'accountish', 'activement', 'adjustory', 'admittancey',
      'adoptify', 'advanciveful', 'affectationy', 'affordish', 'agreeation', 'allowment',
      'annualify', 'appealify', 'appearment', 'appliation', 'arrangify', 'arrivance',
      'assistivey', 'assumptify', 'attachent', 'attemptish', 'attendment', 'attractify',
      'avoidancey', 'awardify', 'awarity', 'barrierful', 'behavify', 'believory',
      'belongment', 'borderish', 'borrowation', 'botherment', 'budgetify', 'burdenish',
      'capabilize', 'cautionize', 'centralment', 'choicify', 'citizenish', 'claimation',
      'clarificate', 'collectify', 'combinement', 'comfortive', 'reclaimish', 'unflexedly',
      'disconfirmize', 'misarranger', 'oversuggest', 'precontain', 'submeasure', 'transapply',
      'interadapt', 'counteradopt', 'misbehavey', 'unpermitory', 'reassistive', 'overadjusty'
    ]
  },
  {
    difficulty: 3,
    real: [
      // Existing 60 (B2 Upper-Intermediate / Academic)
      'advocate', 'ambiguous', 'apparent', 'approach', 'arbitrary', 'assemble',
      'attribute', 'capacity', 'coherent', 'collapse', 'compile', 'complement',
      'conclude', 'conduct', 'conflict', 'consensus', 'consist', 'constant',
      'consume', 'context', 'contrast', 'criteria', 'crucial', 'cumulative',
      'deficit', 'demonstrate', 'derive', 'diagnose', 'diverse', 'domestic',
      'dominant', 'elaborate', 'eliminate', 'emphasis', 'empirical', 'enhance',
      'establish', 'evaluate', 'evident', 'feasible', 'forecast', 'genuine',
      'horizon', 'implement', 'incentive', 'inevitable', 'integrate', 'interpret',
      'justify', 'neglect', 'outcome', 'paradigm', 'plausible', 'priority',
      'regulate', 'relevant', 'reluctant', 'resilient', 'simulate', 'sustainable',
      // New 60 (B2 Upper-Intermediate / Academic)
      'abstract', 'academy', 'adhere', 'acknowledge', 'acquire', 'adaptable',
      'affirm', 'affluent', 'align', 'advise', 'amend', 'alter',
      'alternative', 'analyze', 'anticipate', 'appoint', 'appreciate', 'approve',
      'archive', 'assert', 'assess', 'assign', 'ascend', 'associate',
      'applaud', 'assure', 'attain', 'authorize', 'automate', 'aspect',
      'broaden', 'category', 'cease', 'aspiration', 'chronicle', 'circulate',
      'browse', 'classify', 'collaborate', 'commence', 'commit', 'communicate',
      'compensate', 'compete', 'complex', 'comply', 'component', 'compose',
      'compound', 'comprehend', 'comprise', 'compute', 'conceive', 'concentrate',
      'concept', 'concern', 'confer', 'confine', 'convey', 'conform'
    ],
    fake: [
      // Existing 60
      'prevalate', 'subverent', 'intermize', 'graduatious', 'quantisible', 'reconsidate',
      'apprehendive', 'plausivate', 'thresholize', 'coherentiate', 'incentivate', 'empiricate',
      'advocatious', 'cumulativity', 'paradigmal', 'apparify', 'compilate', 'criterialize',
      'diagnosify', 'elaboratious', 'forecastive', 'integratify', 'justificatious', 'neglectfuly',
      'outcomish', 'prioritify', 'regulational', 'simulatious', 'transmittive', 'undergoment',
      'venturize', 'withdrawment', 'arbitrify', 'assemblate', 'attributiveful', 'capacitify',
      'collapsate', 'concludify', 'conductious', 'consensualy', 'constantize', 'consumptivey',
      'contextify', 'contrastivey', 'crucialize', 'deficitize', 'demonstratify', 'derivationaly',
      'diversifyment', 'domesticment', 'dominancify', 'eliminatish', 'emphasizey', 'enhanciveful',
      'establishify', 'evaluatish', 'evidentize', 'implementish', 'interpretify', 'relevancify',
      // New 60
      'abstractify', 'academify', 'acquirment', 'acknowledgify', 'adaptativeful', 'alterationy',
      'alternatize', 'analyzement', 'anticipatish', 'appointify', 'appreciatify', 'approvement',
      'archivize', 'assertify', 'assessory', 'assignate', 'associatish', 'assumptivey',
      'assurment', 'attainify', 'authorizative', 'automatify', 'categorify', 'ceasement',
      'chroniclify', 'circulatish', 'classificatey', 'collaboratify', 'commencementy', 'commitful',
      'communicatish', 'compensativey', 'competify', 'complexify', 'compliancyful', 'componentify',
      'composify', 'compoundive', 'comprehendish', 'comprisify', 'computify', 'conceivify',
      'concentratish', 'conceptize', 'confermenty', 'confinify', 'conformativey', 'reluctify',
      'resilientize', 'sustainify', 'feasilize', 'inevitablist', 'prioritish', 'paradigmaticy',
      'ambiguify', 'empiricizey', 'allocatish', 'subconsist', 'interconclude', 'overinterpret'
    ]
  },
  {
    difficulty: 4,
    real: [
      // Existing 60 (C1 Advanced Academic)
      'accomplish', 'alleviate', 'ambivalent', 'articulate', 'ascertain', 'augment',
      'benevolent', 'bolster', 'catalyst', 'circumvent', 'coalition', 'coincide',
      'compelling', 'comprehensive', 'concede', 'concur', 'conducive', 'constrain',
      'contingent', 'converge', 'correlate', 'credible', 'culminate', 'deduce',
      'deliberate', 'depict', 'deteriorate', 'deviate', 'discrepancy', 'disseminate',
      'divergent', 'elevate', 'eloquent', 'endeavor', 'erratic', 'exacerbate',
      'exemplify', 'facilitate', 'fluctuate', 'formidable', 'harmonize', 'hypothetical',
      'immerse', 'imperative', 'implicit', 'incur', 'indigenous', 'inherent',
      'jeopardize', 'legitimate', 'lucrative', 'manifest', 'meticulous', 'mitigate',
      'nuance', 'nurture', 'perceive', 'pragmatic', 'preclude', 'proliferate',
      // New 60 (C1 Advanced Academic)
      'accelerate', 'accommodate', 'accumulate', 'abstain', 'adverse', 'aggregate',
      'affluence', 'allege', 'amplify', 'analogous', 'annotate', 'appraise',
      'allot', 'anomaly', 'aspire', 'assertive', 'assimilate', 'attest',
      'assent', 'authentic', 'benchmark', 'bilateral', 'calibrate', 'chronological',
      'cognitive', 'cohesive', 'attire', 'audacity', 'compel', 'averse',
      'bestow', 'bequeath', 'concise', 'blunt', 'consolidate', 'constitute',
      'contemplate', 'contradict', 'controversy', 'convene', 'conjecture', 'criterion',
      'civic', 'cultivate', 'commemorate', 'deplete', 'deprive', 'conspicuous',
      'differentiate', 'diminish', 'discourse', 'discrete', 'disparity', 'displace',
      'disrupt', 'distort', 'dominate', 'contend', 'elicit', 'emulate'
    ],
    fake: [
      // Existing 60
      'conglurate', 'strenuousity', 'proclivate', 'benevolenceful', 'obliquence', 'mitigulate',
      'fluctuosity', 'scrutinizate', 'pragmatify', 'discrepate', 'exacerbrate', 'proliferious',
      'ambivalate', 'meticulize', 'alleviationly', 'precludence', 'accomplishify', 'bolsterize',
      'constrainal', 'deducify', 'elevatious', 'facilitory', 'harmonizant', 'immersiveful',
      'jeopardify', 'manifestory', 'nurturation', 'perceivious', 'reinforcive', 'speculational',
      'traversify', 'validatize', 'articulatify', 'ascertainize', 'augmentiveful', 'catalyzeish',
      'circumventish', 'coalitionaly', 'coincidify', 'compellinglyness', 'concedement', 'concurrenceful',
      'conducivify', 'contingentize', 'convergify', 'correlatious', 'credibilize', 'culminatish',
      'deliberatify', 'depictatious', 'deteriorify', 'deviatish', 'disseminatize', 'divergencify',
      'endeavorfuly', 'erraticize', 'exemplificize', 'formidablize', 'hypothesizey', 'nuancify',
      // New 60
      'acceleratish', 'accommodativey', 'accumulatify', 'aggregatious', 'amplificativey', 'analogousity',
      'annotatify', 'appraisementy', 'assimilatish', 'attestationy', 'authentify', 'benchmarkify',
      'bilateralize', 'calibratish', 'chronologify', 'cognitivize', 'cohesivenessy', 'compellment',
      'concisenessy', 'consolidativey', 'constitutify', 'contemplatish', 'contradictify', 'controversify',
      'convenement', 'corroboratish', 'culminatoryful', 'depletement', 'deprivational', 'differentiativey',
      'diminishify', 'discoursivey', 'discretenessy', 'disparitify', 'displacent', 'disruptatious',
      'distortify', 'elicitment', 'emulativey', 'imperativize', 'implicify', 'incurment',
      'indigenosity', 'inherentize', 'legitimatify', 'lucrativize', 'pragmaticize', 'proliferment',
      'scrutinizey', 'substantify', 'tangibleize', 'underminify', 'unprecedentish', 'viabilize',
      'predominify', 'formidablist', 'inherencify', 'concordify', 'intercalatey', 'subcorrelate'
    ]
  },
  {
    difficulty: 5,
    real: [
      // Existing 60 (C2 Mastery / Literary & GRE)
      'acumen', 'alacrity', 'ameliorate', 'anachronism', 'anomalous', 'antithesis',
      'apocryphal', 'assiduous', 'belligerent', 'cacophony', 'capricious', 'chicanery',
      'circumspect', 'clandestine', 'cogent', 'commensurate', 'compendium', 'concomitant',
      'corroborate', 'deleterious', 'diatribe', 'diffident', 'ebullient', 'enervate',
      'ephemeral', 'equanimity', 'equivocate', 'esoteric', 'exculpate', 'exigent',
      'fastidious', 'garrulous', 'gregarious', 'halcyon', 'hegemony', 'iconoclast',
      'idiosyncrasy', 'ignominious', 'impeccable', 'implacable', 'inchoate', 'indolent',
      'insidious', 'intransigent', 'invective', 'juxtapose', 'laconic', 'magnanimous',
      'mendacious', 'mercurial', 'munificent', 'nefarious', 'obfuscate', 'obsequious',
      'ostentatious', 'parsimonious', 'pernicious', 'perspicacious', 'quixotic', 'ubiquitous',
      // New 60 (C2 Mastery / Literary & GRE)
      'aberration', 'abstruse', 'acerbic', 'acrimony', 'admonish', 'aesthetic',
      'aggrandize', 'alchemy', 'altruistic', 'amalgamate', 'ambivalence', 'amenable',
      'amorphous', 'ancillary', 'antipathy', 'apathy', 'appease', 'archaic',
      'arduous', 'artless', 'ascetic', 'assuage', 'attenuate', 'audacious',
      'austere', 'avarice', 'banal', 'belie', 'beneficent', 'disdain',
      'bombastic', 'burgeon', 'burnish', 'buttress', 'candid', 'castigate',
      'caustic', 'censure', 'chastise', 'coalesce', 'complacent', 'conciliatory',
      'condone', 'conundrum', 'convoluted', 'craven', 'credulous', 'culpable',
      'cupidity', 'decorum', 'deference', 'delineate', 'denigrate', 'deride',
      'desiccate', 'desultory', 'dichotomy', 'didactic', 'dilatory', 'disabuse'
    ],
    fake: [
      // Existing 60
      'perspicuate', 'confabulious', 'veritacious', 'ubiquitence', 'ephemerious', 'corroborify',
      'magnanimious', 'obfuscal', 'recalcitrious', 'juxtaposent', 'equanimical', 'taciturnize',
      'superfluicate', 'intransigentize', 'anachronate', 'circumspectious', 'acumenize', 'belligerencyful',
      'clandestinize', 'deleteriousity', 'eloquate', 'fastidial', 'gregariate', 'halcyonize',
      'impeccablist', 'laconify', 'munificate', 'nefariate', 'ostentatify', 'perniciousity',
      'quixotize', 'sagacify', 'alacritious', 'ameliorify', 'anomalize', 'antithesify',
      'apocryphate', 'assiduosity', 'cacophonify', 'capriciate', 'chicanerize', 'cogentify',
      'commensurify', 'compendiate', 'concomitancyful', 'diatribize', 'diffidencify', 'ebullientize',
      'enervatish', 'equivocatoryful', 'esotericize', 'exculpatify', 'exigencify', 'garrulosityful',
      'hegemonizey', 'iconoclastify', 'idiosyncratify', 'ignominify', 'implacablize', 'parsimoniate',
      // New 60
      'aberratize', 'abstrusify', 'acerbicate', 'acrimonify', 'admonishate', 'aesthetify',
      'aggrandizementy', 'alchemify', 'altruisticate', 'amalgamatize', 'ambivalencify', 'amenablist',
      'amorphify', 'ancillarify', 'antipathize', 'apathify', 'appeasementy', 'archaicizey',
      'arduosityful', 'artlessnessy', 'ascetify', 'assuagify', 'attenuatish', 'audaciousity',
      'austerify', 'avaricify', 'banalizey', 'beneficentiate', 'bombastify', 'burgeonize',
      'burnishify', 'buttressize', 'candidify', 'castigatish', 'causticize', 'censurify',
      'chastisementy', 'coalescify', 'complacentize', 'conciliatorify', 'condonement', 'conundrumize',
      'convolutivey', 'cravenize', 'credulosity', 'culpabilify', 'cupiditize', 'decorumize',
      'deferencify', 'delineatish', 'denigratify', 'deridement', 'desiccatish', 'desultorify',
      'dichotomify', 'didacticizey', 'dilatorify', 'disabusify', 'mendaciousity', 'obsequiousity'
    ]
  }
];

let rsSeq = 1;
export const READ_SELECT_BANK = READ_SELECT_LEVELS.flatMap(({ difficulty, real, fake }) => [
  ...real.map((word) => ({ id: `rs${rsSeq++}`, word, isReal: true, difficulty })),
  ...fake.map((word) => ({ id: `rs${rsSeq++}`, word, isReal: false, difficulty }))
]);
