window.NETWORK_DATA = (() => {
  const LANES = {
    tech:      {label:"TECH / AI",             color:"#5aa9ff", ax:0.76, ay:0.10},
    donors:    {label:"DONORS / ELECTORAL",    color:"#a3e635", ax:0.40, ay:0.09},
    doctrine:  {label:"DOCTRINE",              color:"#9b7bff", ax:0.08, ay:0.26},
    trump:     {label:"TRUMP CORE",            color:"#ff3ea5", ax:0.38, ay:0.40},
    admin:     {label:"OFFICIALS",             color:"#f0abfc", ax:0.72, ay:0.40},
    gulf:      {label:"GULF / SOVEREIGN",      color:"#28e0d0", ax:0.92, ay:0.34},
    epstein:   {label:"EPSTEIN ORBIT",         color:"#ffb000", ax:0.08, ay:0.74},
    crypto:    {label:"CRYPTO",                color:"#7de0ff", ax:0.38, ay:0.86},
    patron:    {label:"RUSSIAN PATRON",        color:"#ff7a59", ax:0.88, ay:0.86},
    pardons:   {label:"PARDONS",               color:"#ff6fa8", ax:0.60, ay:0.66},
    enablers:  {label:"ENABLERS / BANKING",    color:"#9fb8ad", ax:0.68, ay:0.92},
    influence: {label:"INFLUENCE OPS",         color:"#c084fc", ax:0.19, ay:0.52},
    dialog:    {label:"DIALOG",                color:"#cbd5e1", ax:0.60, ay:0.24},
    media:     {label:"MEDIA / INFLUENCERS",   color:"#fbbf24", ax:0.55, ay:0.78}
  };

  const EDGE_COLORS = {
    money:"#ffd166", doctrine:"#9b7bff", legal:"#ff8a3d",
    social:"#7fa6b8", appoint:"#7de0ff", event:"#ff3ea5"
  };

  const NODES = [
    {id:"jensen", name:"Jensen Huang (Nvidia)", lane:"tech", r:15,
     note:"Nvidia CEO. Meets Trump repeatedly and negotiates export licences in person — the 15% H20 revenue share was reportedly haggled down from 20%, and in the H200 talks Trump opened at 50% before he accepted 25%. Joined the Saudi investment forum (May 2025) and the UK state visit. Named to PCAST."},
    {id:"nvidia", name:"Nvidia", lane:"tech", r:15,
     note:"Chipmaker. Named technology partner on Stargate, ~$1M to the inaugural committee, and central to the UAE chip framework. Tied to the government by an unusual revenue-share on China sales."},
    {id:"ellison", name:"Larry Ellison", lane:"tech", r:14,
     note:"Oracle chairman, one of the world's richest. Gave $45M to a pro-Trump group (disclosed in a House letter, Dec 2026). Oracle sits in Stargate and TikTok; son David runs Paramount Skydance. Also funds the Tony Blair Institute."},
    {id:"oracle", name:"Oracle", lane:"tech", r:14,
     note:"Stargate anchor and TikTok investor. Its VA electronic-records contract ceiling was raised by about $17B to $27B in August 2025."},
    {id:"altman", name:"Sam Altman (OpenAI)", lane:"tech", r:12,
     note:"OpenAI CEO. $1M to the inaugural committee; Stargate co-founder; notably excluded from PCAST."},
    {id:"openai", name:"OpenAI", lane:"tech", r:12,
     note:"Equity funder and technology partner in Stargate; $1M to the inaugural committee."},
    {id:"son", name:"Masayoshi Son", lane:"tech", r:11,
     note:"SoftBank CEO; Stargate equity funder."},
    {id:"stargate", name:"Stargate", lane:"tech", r:16,
     note:"The $500B AI infrastructure venture, announced at the White House on 21 Jan 2025. Equity: OpenAI, SoftBank, Oracle and MGX."},
    {id:"sacks", name:"David Sacks", lane:"tech", r:12,
     note:"White House AI and crypto czar; co-chairs PCAST. Reported to hold two ethics waivers while retaining broad AI and crypto holdings."},
    {id:"kratsios", name:"Michael Kratsios", lane:"tech", r:10,
     note:"Senior technology adviser; co-chairs PCAST."},
    {id:"pcast", name:"PCAST", lane:"tech", r:13,
     note:"President's Council of Advisors on Science and Technology: Zuckerberg, Huang, Ellison, Andreessen, Brin, Catz, Dell, Su and others. Its roster has been described as reading like a cap table."},
    {id:"zuck", name:"Mark Zuckerberg (Meta)", lane:"tech", r:12,
     note:"Meta CEO; ~$1M to the inaugural committee; PCAST."},
    {id:"andreessen", name:"Marc Andreessen", lane:"tech", r:11,
     note:"a16z co-founder; PCAST. a16z spent about $1.49M on federal lobbying, much of it aimed at pre-empting state AI rules."},
    {id:"brin", name:"Sergey Brin (Google)", lane:"tech", r:10,
     note:"Google co-founder; PCAST."},
    {id:"su", name:"Lisa Su (AMD)", lane:"tech", r:11,
     note:"AMD CEO; AMD agreed to the same 15% China revenue share on its MI308 chip; PCAST."},
    {id:"dell", name:"Michael Dell", lane:"tech", r:10,
     note:"Dell CEO; PCAST."},
    {id:"tiktok", name:"TikTok US joint venture", lane:"tech", r:11,
     note:"The US TikTok venture. Oracle and MGX are tied in; binding agreements signed Dec 2025, cleared by executive order."},
    {id:"palantir", name:"Palantir", lane:"tech", r:13,
     note:"Data-analytics and surveillance contractor co-founded by Peter Thiel (chairman) and Joe Lonsdale. Both are named on Dialog's leaked directory."},
    {id:"srivastava", name:"Gaurav Srivastava", lane:"tech", r:11,
     note:"Alleged conman and discredited FBI informant; a major donor to the Trump-run Kennedy Center. FT (Dec 2026): he has operated as an unofficial channel between Washington and Tehran, meeting Treasury's acting under-secretary for terrorism and financial intelligence; Witkoff and Kushner have also worked with him on Iran matters since at least April."},

    {id:"lutnick", name:"Howard Lutnick", lane:"admin", r:16,
     note:"Commerce Secretary. Former Cantor Fitzgerald CEO. Defended his ties to the family firm at a tense Senate Banking hearing (Dec 2026), saying he divested his stake and that the firm is now run by his sons. Lawmakers are examining whether Commerce decisions on AI chip exports to China benefited Cantor and its clients."},
    {id:"cantor", name:"Cantor Fitzgerald", lane:"admin", r:14,
     note:"The financial services firm Lutnick ran, now led by his sons. Holds about $1B in Nvidia stock (the company says most hedges client equity swaps). Has a convertible bond position in the holding company that owns Tether, reportedly worth up to $600M with the right to 5% equity."},
    {id:"brandon_lutnick", name:"Brandon Lutnick", lane:"admin", r:11,
     note:"Howard Lutnick's son; replaced his father as Cantor Fitzgerald chairman and CEO. His ownership interests were transferred into trusts for the benefit of Lutnick's children."},
    {id:"kyle_lutnick", name:"Kyle Lutnick", lane:"admin", r:11,
     note:"Howard Lutnick's son; Cantor Fitzgerald executive vice chairman and a Newmark board member."},
    {id:"tether", name:"Tether", lane:"admin", r:11,
     note:"Stablecoin issuer. Cantor Fitzgerald holds a convertible bond in the holding company that owns Tether — reportedly up to $600M with the right to a 5% equity stake (Democracy Defenders Fund)."},
    {id:"demdefend", name:"Democracy Defenders Fund", lane:"admin", r:10,
     note:"Ethics watchdog. Its Dec 2026 report argues Lutnick's divestiture into trusts for his children does not truly separate his interests, and that he has used Commerce authorities in ways favouring Cantor and its clients. Chief ethics counsel: Virginia Canter."},
    {id:"blanche", name:"Todd Blanche", lane:"admin", r:16,
     note:"Attorney General. Trump announced the nomination on 3 June 2026 to succeed Pam Bondi; the Senate confirmed him 50–49 on 8 Aug 2026 (Collins and Murkowski the only Republicans against; McConnell did not vote) and he was sworn in on 10 Aug 2026. Previously deputy attorney general and acting AG. As deputy he oversaw investigations of Trump foes including James Comey, indicted in April 2026. His nomination stalled over bipartisan concern about Trump's IRS lawsuit settlement and only moved after he confirmed in writing that a planned $1.8B compensation fund for Trump allies was being rescinded."},
    {id:"bondi", name:"Pam Bondi", lane:"admin", r:11,
     note:"Attorney General before Blanche; succeeded by him in August 2026."},
    {id:"bove", name:"Emil Bove", lane:"admin", r:10,
     note:"Former Trump lawyer, now a federal appeals court judge; administered the oath to Blanche at the White House."},
    {id:"comey", name:"James Comey", lane:"admin", r:11,
     note:"Former FBI director; indicted again in April 2026, the second time since Trump returned to office."},
    {id:"netanyahu", name:"Benjamin Netanyahu", lane:"admin", r:16,
     note:"Israeli prime minister for most of Trump's second term. In August 2026 he publicly rejected Trump's 15-point Gaza plan ('Israel rejects the 15-point document'), insisting there would be no withdrawal until Hamas fully disarmed, and vowed that 'as long as I am prime minister, no Palestinian state will arise'. By December 2026 he is referred to as a former prime minister — Gadi Eisenkot's office is the one dealing with the Board of Peace."},
    {id:"eisenkot", name:"Gadi Eisenkot", lane:"admin", r:14,
     note:"Israeli prime minister as of December 2026. His office has given Trump's Board of Peace 'several weeks' before a Trump meeting; Israel's endorsement of the 20-point plan is now referred to as having been given 'during Prime Minister Netanyahu's tenure'."},
    {id:"boardofpeace", name:"Board of Peace (Gaza)", lane:"admin", r:14,
     note:"International body launched by Trump in January 2026 to run Gaza's administration, security and reconstruction after the war. In December 2026 it signed a deal with Cairo to train a new civilian Gaza police force in Egypt, working with the National Committee for the Administration of Gaza (NCAG), the body intended to take over governance from Hamas."},
    {id:"blair", name:"Tony Blair", lane:"admin", r:12,
     note:"Former UK PM; sits on Trump's 'Board of Peace' for Gaza. His institute pushed the European Commission and policymakers to back Trump's Gaza plans (FTM)."},
    {id:"tbi", name:"Tony Blair Institute", lane:"admin", r:11,
     note:"Funded by Larry Ellison, a key Trump ally; pushed European policymakers on Trump's Gaza plan (FTM)."},

    {id:"dana_white", name:"Dana White", lane:"media", r:16,
     note:"UFC president and CEO, and one of Trump's oldest friends in business — Trump attended UFC events with him throughout the second term. Trump said in November 2026 he had offered White the job of White House press secretary, calling him 'the Great Dana White, a violent Fighter and Warrior'; White met Trump that Monday and declined. In May 2026 the UFC staged a card on the White House South Lawn, with a wire-mesh Octagon under 'The Claw' — an event seeded when Trump leaned over to White at Madison Square Garden in November 2024."},
    {id:"ufc", name:"UFC / TKO", lane:"media", r:13,
     note:"The mixed-martial-arts promotion (legal name Zuffa; TKO Group as parent). First-quarter 2026 revenues of $401M, up 12% year on year; TKO shares up more than 85% over 30 months. A Paramount offer for the company beat Wall Street expectations by about 20% (Wolfe Research analyst Peter Supino)."},
    {id:"ufc_whitehouse", name:"White House UFC (2026)", lane:"media", r:12,
     note:"A UFC card on the White House South Lawn: temporary seating installed by the UFC, which also foots the bill for damaged grass. Hosted around America's 250th anniversary and Trump's 80th birthday (June 2026)."},
    {id:"manosphere", name:"Manosphere / masculinist turn", lane:"media", r:11,
     note:"The New York Times wrote in March 2025 that Dana White 'has helped define a new, masculinist American mainstream'. White responded: 'There's nothing I hate worse than men that don't act like men. So if that puts me in the manosphere, then I guess I'm in.'"},
    {id:"maga_influencers", name:"MAGA social-media stars", lane:"media", r:13,
     note:"A new class of pro-Trump online influencers who blur consulting, advocacy and journalism. Wall Street Journal reporter Maggie Severns has documented corporate and foreign interests pouring money into paying them to promote causes — people with podcasts and large followings, many of them friends of White House staff, giving them real clout with the people who want the president's ear."},
    {id:"wsj_severns", name:"Maggie Severns (WSJ)", lane:"media", r:10,
     note:"Wall Street Journal reporter covering the paid-influencer economy around the White House."},
    {id:"maga_media", name:"Right-wing media machine", lane:"media", r:11,
     note:"Podcasts, influencers and outlets whose relationship with the White House has become a pipeline: Advisers now reach the president's attention through social-media influencers as much as through traditional outlets."},

    {id:"inaugural", name:"Inaugural committee (2025)", lane:"donors", r:15,
     note:"Trump–Vance inaugural committee raised a record $239M, more than double the previous record, with at least ~140 donors of $1M or more and no contribution limits."},
    {id:"adelson", name:"Miriam Adelson", lane:"donors", r:13,
     note:"Physician and megadonor; at least $100M to the 2024 campaign and $1M to the inauguration."},
    {id:"mellon", name:"Timothy Mellon", lane:"donors", r:12,
     note:"Reclusive billionaire; one of the largest 2024 campaign donors."},
    {id:"musk", name:"Elon Musk", lane:"donors", r:15,
     note:"Spent roughly $250M+ backing the 2024 campaign; reported to have lobbied for Vance as VP. Did not donate to the inaugural committee. Named on Dialog's leaked 113-name directory."},
    {id:"griffin", name:"Ken Griffin", lane:"donors", r:11,
     note:"Citadel founder; $1M to the inauguration."},
    {id:"bigtech", name:"Big Tech $1M club", lane:"donors", r:12,
     note:"Meta, Amazon, Google, Apple, Nvidia, OpenAI, Qualcomm and Uber each gave about $1M to the inaugural committee."},
    {id:"pilgrims", name:"Pilgrim's Pride", lane:"donors", r:11,
     note:"Poultry producer; the single largest inaugural donor at $5M."},
    {id:"ripple", name:"Ripple Labs", lane:"donors", r:11,
     note:"Crypto company; about $4.9M to the inauguration."},
    {id:"robinhood", name:"Robinhood", lane:"donors", r:10,
     note:"Trading app; $2M to the inauguration."},
    {id:"isaacman", name:"Jared Isaacman", lane:"donors", r:10,
     note:"Billionaire donor of $2M and NASA administrator nominee."},
    {id:"stephens", name:"Warren Stephens", lane:"donors", r:10,
     note:"Arkansas investment banker; $4M to the inauguration and ambassador to the UK nominee."},
    {id:"pratt", name:"Anthony Pratt", lane:"donors", r:10,
     note:"Australian billionaire; $2M to the inauguration."},
    {id:"donorstrust", name:"DonorsTrust", lane:"donors", r:11,
     note:"US conservative funding organisation. FTM: channelled $350,000 through a foundation to support Visegrad24, a Polish media outlet spreading anti-immigration narratives."},
    {id:"visegrad24", name:"Visegrad24", lane:"donors", r:11,
     note:"Polish media outlet promoting anti-immigration narratives; funded via DonorsTrust in FTM reporting. The same investigation uncovered a previously unpublicised visit to Slovakia by a Trump administration diplomat, Samuel Samson."},
    {id:"dsa_pressure", name:"EU DSA pressure (2026)", lane:"donors", r:12,
     note:"Trump allies targeting European NGOs in the fight over the EU's Digital Services Act: visa bans including a former senior EU commissioner, congressional letters demanding internal documents, and letters to NGOs from a key Trump ally (FTM)."},
    {id:"pe_401k", name:"401(k) private-equity rule", lane:"donors", r:11,
     note:"Trump administration rule letting private equity into 401(k) retirement plans — a change Wall Street donors had sought for years (The Lever). It came from an agency run by a Trump-appointed former financial executive whose firm insured employers against such lawsuits."},

    {id:"yarvin", name:"Curtis Yarvin", lane:"doctrine", r:14,
     note:"Neoreactionary essayist ('Mencius Moldbug'). Wrote the Patchwork and 'rewrite the Constitution' playbooks. Reported 2026 break: called for Trump's resignation over insufficient transformation."},
    {id:"vance", name:"JD Vance", lane:"doctrine", r:16,
     note:"Vice President. Named Yarvin in a 2021 podcast while describing wholesale replacement of the federal workforce; wrote the foreword to Kevin Roberts' book."},
    {id:"thiel", name:"Peter Thiel", lane:"doctrine", r:16,
     note:"Founders Fund. Introduced Trump to Vance in 2021; leading career donor to Vance; funded Yarvin-adjacent ventures. Co-founded Dialog in 2006 with Auren Hoffman and chairs Palantir."},
    {id:"roberts", name:"Kevin Roberts", lane:"doctrine", r:12,
     note:"Heritage Foundation president; Project 2025 architect. Reported to receive spiritual direction from a DC Opus Dei center."},
    {id:"heritage", name:"Heritage Foundation", lane:"doctrine", r:18,
     note:"Project 2025 / Mandate for Leadership: personnel lists, agency dismantling, Schedule F reclassification."},
    {id:"leo", name:"Leonard Leo / Teneo", lane:"doctrine", r:12,
     note:"Federalist Society network; Marble Freedom Trust (reported $1.6B from Barre Seid). Teneo sits on the Project 2025 advisory board."},
    {id:"rockbridge", name:"Rockbridge Network", lane:"doctrine", r:12,
     note:"Donor-and-staffing network aligned with Thiel and Vance; its 'government-in-waiting' pillar mirrors Project 2025."},
    {id:"sovereign", name:"Sovereign House", lane:"doctrine", r:10,
     note:"New York venue and soiree scene associated with Yarvin. Thiel funding is reported but unconfirmed."},

    {id:"trump", name:"Donald Trump", lane:"trump", r:22,
     note:"The network's switchboard: appointment, pardon, tariff, pressure and symbol."},
    {id:"trumporg", name:"Trump Organization", lane:"trump", r:14,
     note:"Family business run by Eric and Donald Jr. Its June 2026 disclosure showed ~$60M in 2025 foreign real-estate fees, $38M of that from Gulf developers ($21.9M from Dar Global)."},
    {id:"donjr", name:"Donald Trump Jr.", lane:"trump", r:13,
     note:"Eldest son; Trump Organization EVP. His 2026 Bahamas wedding afterparty is the 'friend paid for the wedding' data point, and his 2005 wedding afterparty has a second, single-source one."},
    {id:"eric", name:"Eric Trump", lane:"trump", r:13,
     note:"Trump Organization EVP. Also named in the World Liberty Financial UAE deal — WSJ reported he signed the $500M stock purchase agreement on the company's behalf."},
    {id:"ivanka", name:"Ivanka Trump", lane:"trump", r:11,
     note:"Daughter; married Kushner in 2009."},
    {id:"tiffany", name:"Tiffany Trump", lane:"trump", r:11,
     note:"Daughter; married Michael Boulos. Her father-in-law is Massad Boulos."},
    {id:"kushner", name:"Jared Kushner", lane:"trump", r:16,
     note:"Son-in-law. Left the White House 20 Jan 2021 and launched Affinity Partners the next day; reported return as Middle East envoy in the second term. Named on Dialog's leaked directory."},
    {id:"charleskushner", name:"Charles Kushner", lane:"trump", r:11,
     note:"Kushner's father. Pardoned in 2020, then appointed ambassador to France in 2025."},
    {id:"witkoff", name:"Steve Witkoff", lane:"trump", r:14,
     note:"Real-estate developer, Middle East envoy in the second term, and co-founder of World Liberty Financial with his son Zach. Reported business partner / diplomatic ally of Sheikh Tahnoon."},
    {id:"boulos", name:"Massad Boulos", lane:"trump", r:11,
     note:"Lebanese-American businessman; Tiffany's father-in-law; senior adviser on Arab and Middle Eastern affairs in the second term."},
    {id:"bettina", name:"Bettina Anderson", lane:"trump", r:10,
     note:"Married Donald Trump Jr. in the Bahamas in May 2026. Publicly described the Russian-funded afterparties as an 'extraordinarily generous wedding gift from a friend'."},
    {id:"evt1993", name:"Trump–Maples wedding (1993)", lane:"trump", r:10,
     note:"Plaza Hotel reception. Photos published by CNN show Epstein attending; they undercut attempts to downplay the association."},
    {id:"evt2005", name:"Don Jr wedding (2005)", lane:"trump", r:10,
     note:"Afterparty reported to have been paid for by a Russian businessman — single-source reporting, identity unresolved here."},
    {id:"evt2026", name:"Don Jr wedding (2026)", lane:"trump", r:12,
     note:"Three-day Bahamas celebration, May 2026. ProPublica reported the afterparties — a private-island rental and the fireworks — were bankrolled by Umar Kremlev through a Dubai IBA entity."},

    {id:"affinity", name:"Affinity Partners", lane:"gulf", r:17,
     note:"Kushner's Miami private-equity firm. ~$6.16B AUM by March 2026, roughly 99% foreign capital (House Judiciary letter); Senate Finance estimated about $137M in PIF fees by August 2026. Raised $5B more in 2025 (New Yorker). Senate Finance: at least $112M in fees since 2021, no profits returned as of July."},
    {id:"pif", name:"Saudi PIF", lane:"gulf", r:15,
     note:"Saudi Public Investment Fund. Committed $2B to Affinity in 2021 over its own screening panel's objection (reported). Also funds LIV Golf and backs the Diriyah project."},
    {id:"mbs", name:"Mohammed bin Salman", lane:"gulf", r:13,
     note:"Saudi crown prince, PIF chair. White House visit November 2025; F-35 sales approved."},
    {id:"rumayyan", name:"Yasir Al-Rumayyan", lane:"gulf", r:11,
     note:"PIF governor; chair of Saudi Aramco and LIV Golf."},
    {id:"qia", name:"Qatar Investment Authority", lane:"gulf", r:12,
     note:"Affinity backer; owns Qatari Diar."},
    {id:"qataridiar", name:"Qatari Diar", lane:"gulf", r:11,
     note:"Qatari state real-estate company; partner on the Simaisma golf-and-villa development north of Doha."},
    {id:"qatarroyal", name:"Qatari ruling family", lane:"gulf", r:13,
     note:"Gifted the US a Boeing 747-8 valued near $400M for Air Force One use, with transfer to the Trump presidential library planned after the term."},
    {id:"lunate", name:"Abu Dhabi / Lunate", lane:"gulf", r:12,
     note:"UAE sovereign fund; roughly $1.5B added alongside QIA in December 2024 (reported). NYT (Oct 2026): Sheikh Tahnoon 'controls companies that oversee Lunate'."},
    {id:"tahnoon", name:"Sheikh Tahnoon bin Zayed", lane:"gulf", r:14,
     note:"UAE national security adviser ('spy sheikh' in press coverage); chairs G42 and MGX, controls Royal Group. Reported backer of the Aryam purchase of World Liberty. NYT: controls companies that oversee Lunate."},
    {id:"g42", name:"G42", lane:"gulf", r:12,
     note:"Abu Dhabi AI firm chaired by Tahnoon. Its general counsel Martin Edelman and CEO Peng Xiao took World Liberty board seats."},
    {id:"mgx", name:"MGX", lane:"gulf", r:13,
     note:"Abu Dhabi investment vehicle chaired by Tahnoon; used USD1 to place $2B into Binance; an initial equity funder of Stargate; a 15% investor in the TikTok US venture."},
    {id:"chips", name:"UAE AI chip deal (2025)", lane:"gulf", r:11,
     note:"Framework for up to ~500,000 advanced AI chips annually; reporting said roughly a fifth would flow to G42. Announced about two months after the World Liberty agreement was signed."},
    {id:"darGlobal", name:"Dar Global", lane:"gulf", r:12,
     note:"International arm of Saudi developer Dar Al Arkan. Partner on Trump-branded projects: a Dubai tower, Diriyah (outside Riyadh), Jeddah and the Simaisma golf project in Qatar."},
    {id:"sajwani", name:"Hussain Sajwani / DAMAC", lane:"gulf", r:12,
     note:"Emirati developer behind the Dubai Trump golf club; announced at least $20B in US data-center investment at a January 2025 press conference with Trump."},
    {id:"livgolf", name:"LIV Golf", lane:"gulf", r:11,
     note:"Saudi PIF-funded golf tour that has paid Trump-owned courses to host events."},
    {id:"evtGulfTour", name:"Gulf tour (May 2025)", lane:"gulf", r:11,
     note:"Saudi $600B investment pledge and $142B arms package; UAE $1.4T commitment; Qatar deals. The Trump Organization had projects in all three countries."},
    {id:"phoenix", name:"Phoenix Financial (Tel Aviv)", lane:"gulf", r:11,
     note:"Affinity Partners' largest holding; the firm put hundreds of millions into Elbit Systems and other arms firms. Affinity cashed in a quarter of its stake for $340M+ (CNN)."},
    {id:"elbit", name:"Elbit Systems", lane:"gulf", r:10,
     note:"Israel's largest arms manufacturer; Phoenix Financial — Affinity's largest holding — has poured hundreds of millions into it (CNN)."},
    {id:"arxis", name:"Arxis (defense)", lane:"gulf", r:10,
     note:"US defense contractor making components for the F-35, destroyers, nuclear submarines and missile defense. Affinity held a $32M stake (The Atlantic)."},

    {id:"epstein", name:"Jeffrey Epstein", lane:"epstein", r:18,
     note:"Financier. 2008 state plea, 2019 federal indictment, died in custody August 2019. File releases continued through 2025–26."},
    {id:"maxwell", name:"Ghislaine Maxwell", lane:"epstein", r:14,
     note:"Convicted in 2021 on sex-trafficking charges; incarcerated."},
    {id:"wexner", name:"Les Wexner", lane:"epstein", r:12,
     note:"L Brands / Victoria's Secret. Prosecutors said Epstein misappropriated a substantial part of his fortune."},
    {id:"black", name:"Leon Black", lane:"epstein", r:12,
     note:"Apollo co-founder; roughly $158M paid to Epstein between 2012 and 2017 for purported tax and estate work (Dechert review)."},
    {id:"jpm", name:"JPMorgan Chase", lane:"epstein", r:13,
     note:"Held Epstein accounts 1998–2013; settled with the US Virgin Islands ($75M) and a victim class ($290M)."},
    {id:"db", name:"Deutsche Bank", lane:"epstein", r:12,
     note:"Took Epstein on after JPMorgan exited in 2013; roughly 40 accounts, closed shortly before his death. Also the subject of the 2026 'Inside Deutsche Bank' leak."},
    {id:"rodlarsen", name:"Terje Rød-Larsen", lane:"epstein", r:11,
     note:"Former International Peace Institute president. Files show visa recommendation letters and a $250,000 order; $5M in Epstein's will. Corruption investigations opened in Norway and France."},
    {id:"acosta", name:"Alexander Acosta", lane:"epstein", r:11,
     note:"US Attorney who signed the 2008 non-prosecution agreement; later Trump's Labor Secretary."},
    {id:"kellen", name:"Sarah Kellen", lane:"epstein", r:10,
     note:"Named in prosecution documents as part of Epstein's operational core; never tried in the 2019 case."},
    {id:"giuffre", name:"Virginia Giuffre", lane:"epstein", r:10,
     note:"Central accuser in Giuffre v. Maxwell; her civil suit produced the flight logs and deposition material."},
    {id:"flightlogs", name:"Epstein flight logs", lane:"epstein", r:11,
     note:"Pilot logbooks and FAA records covering thousands of flights. Courts and the DOJ releases have published large portions"},
    {id:"evt2010", name:"Chelsea Clinton wedding (2010)", lane:"epstein", r:10,
     note:"A photograph from this wedding entered as a court exhibit showing Maxwell in the US while her deposition claimed she had flown to England."},

    {id:"wlf", name:"World Liberty Financial", lane:"crypto", r:17,
     note:"Crypto venture co-founded by the Witkoffs and the Trumps; the Trump family held about 60%. WSJ reported a pre-inauguration deal giving an Emirati vehicle 49%. Trump-affiliated companies received close to $800M from World Liberty; Trump reported >$1.4B in crypto income for 2025 (Reuters tally of his disclosure)."},
    {id:"usd1", name:"USD1 stablecoin", lane:"crypto", r:12,
     note:"Dollar-pegged stablecoin issued by World Liberty. After a $2B placement it earned tens of millions in Treasury interest on the reserve."},
    {id:"trumpcoin", name:"$TRUMP memecoin", lane:"crypto", r:11,
     note:"Launched January 2025; one study counts crypto as having moved roughly $2.9B to the Trump family by May 2025."},
    {id:"zachwitkoff", name:"Zach Witkoff", lane:"crypto", r:12,
     note:"World Liberty CEO and co-founder, Steve Witkoff's son. Announced the $2B MGX/Binance stablecoin deal in Dubai beside Eric Trump."},
    {id:"herro", name:"Chase Herro", lane:"crypto", r:10,
     note:"World Liberty co-founder; an affiliate entity received part of the UAE payment per WSJ."},
    {id:"folkman", name:"Zak Folkman", lane:"crypto", r:10,
     note:"World Liberty co-founder; reported as a board observer with limited participation."},
    {id:"aryam", name:"Aryam Investment 1", lane:"crypto", r:12,
     note:"Delaware vehicle linked to Sheikh Tahnoon's G42 that bought 49% of World Liberty. WSJ: of the $250M first tranche, about $187M went to Trump family entities."},
    {id:"dtmarks", name:"DT Marks DEFI LLC", lane:"crypto", r:11,
     note:"Trump family entity named in the WSJ reporting as a recipient of the Aryam payment."},
    {id:"binance", name:"Binance", lane:"crypto", r:13,
     note:"World's largest crypto exchange; received a $2B investment from MGX settled in USD1; spent weeks under scrutiny over its role in promoting the token."},
    {id:"sec_wlf", name:"SEC inquiry (World Liberty)", lane:"crypto", r:11,
     note:"POGO obtained records showing an SEC 'matter under inquiry' into World Liberty Financial dated 18 Feb 2025 — about a month after the inauguration. The SEC said it never became an investigation and career staff handled it."},

    {id:"kremlev", name:"Umar Kremlev", lane:"patron", r:15,
     note:"Russian businessman, IBA president since 2020. Also known as Umar Lutfulloev. Received Putin's Order of Friendship; reportedly paid for Don Jr's 2026 wedding afterparties."},
    {id:"iba", name:"International Boxing Association", lane:"patron", r:13,
     note:"Boxing body expelled from the Olympic movement by the IOC in 2023 over finances and Russian ties; funded by Gazprom."},
    {id:"gazprom", name:"Gazprom", lane:"patron", r:11,
     note:"Russian state energy giant; reported sponsor backing for the IBA."},
    {id:"ibchallenger", name:"IB Challenger (Dubai)", lane:"patron", r:10,
     note:"Dubai-based entity affiliated with the IBA through which the wedding payments were reportedly routed."},
    {id:"putin", name:"Vladimir Putin", lane:"patron", r:14,
     note:"Kremlin leader; awarded Kremlev the Order of Friendship, with Kremlev travelling in the delegation to China. NYT (Oct 2026): pitched Kushner and Witkoff a sale of Lukoil's foreign assets."},
    {id:"rybolovlev", name:"Dmitry Rybolovlev", lane:"patron", r:11,
     note:"Russian billionaire who bought Trump's Palm Beach mansion in 2008 for $95M — a sale long cited in Trump-related financial reporting."},
    {id:"patron2005", name:"2005 afterparty patron", lane:"patron", r:10,
     note:"A Russian businessman reported to have paid for the afterparty at Don Jr's 2005 wedding. Single-source; treat as alleged."},
    {id:"lukoil", name:"Lukoil foreign assets", lane:"patron", r:11,
     note:"NYT (3 Oct 2026): Putin pitched Kushner and Witkoff a sale of Lukoil's foreign assets."},

    {id:"cz", name:"Changpeng Zhao (CZ)", lane:"pardons", r:15,
     note:"Binance founder. Pleaded guilty in 2023 to enabling money laundering and served four months; still a major shareholder. Applied for a pardon in April 2025 and was pardoned in October 2025. Denies any business relationship with the Trump family."},
    {id:"ulbricht", name:"Ross Ulbricht", lane:"pardons", r:11,
     note:"Silk Road founder; two life sentences plus 40 years for running the dark-web drug marketplace. Pardoned 21 Jan 2025 — a promise Trump made at the Libertarian convention."},
    {id:"joh", name:"Juan Orlando Hernández", lane:"pardons", r:13,
     note:"Former Honduran president; 45 years for conspiring to import 400+ tons of cocaine. Pardoned 1 Dec 2025, released from prison the day after."},
    {id:"stone", name:"Roger Stone", lane:"pardons", r:11,
     note:"Longtime Trump ally; reported to have delivered Hernández's clemency letter to the president."},
    {id:"clemency", name:"Pardon power (2025–26)", lane:"pardons", r:12,
     note:"Second-term clemency as a node: ~1,500 Jan 6 defendants, Ulbricht, CZ, Hernández, and commutations/pardons for Santos, Cuellar and Leiweke."},
    {id:"santos", name:"George Santos", lane:"pardons", r:10,
     note:"Sentenced to 7 years for fraud and identity theft; sentence commuted, released after less than three months."},
    {id:"cuellar", name:"Henry Cuellar", lane:"pardons", r:10,
     note:"Texas Democrat facing bribery charges; pardoned Dec 2, 2025 before trial."},

    {id:"db_leak", name:"Deutsche Bank leak", lane:"enablers", r:14,
     note:"'Inside Deutsche Bank': 15M+ leaked documents, two whistleblowers, 230+ journalists at 56 outlets (FTM). The files show DB assured US authorities after 2016 that Trump had 'no bank-related connections' to Russia, while internal records suggest otherwise."},
    {id:"wingman", name:"Wingman network", lane:"enablers", r:12,
     note:"Money-laundering network exposed at trial in the Deutsche Bank leak reporting. FTM describes links to the Kremlin, Viktor Orbán and Trump's chief of staff."},
    {id:"mkb", name:"MKB Bank (Orbán-linked)", lane:"enablers", r:11,
     note:"Hungarian bank described by FTM as a gateway for Russian money into Europe — a Deutsche Bank partner that struggled to establish the full extent of the operation."},
    {id:"danske", name:"Danske Bank", lane:"enablers", r:11,
     note:"Its money-laundering-plagued branch sent suspicious transactions to Trump that Deutsche Bank flagged to authorities (Berlingske, via FTM); one came weeks before Trump announced his 2016 candidacy."},
    {id:"deripaska", name:"Oleg Deripaska", lane:"enablers", r:13,
     note:"Russian oligarch. Pandora Papers (FTM/ICIJ): a right-wing Albanian party paid a Trump fixer with Kremlin-linked cash; documents trace money through Scotland, the US, Hong Kong and Liechtenstein. Featured in the Mueller probe."},
    {id:"cta_registry", name:"Beneficial-ownership registry", lane:"enablers", r:13,
     note:"FinCEN's Corporate Transparency Act database — the shell-company ownership registry law enforcement uses to follow the money. Treasury announced in Aug 2026 it would destroy the registry and the data already collected (The Bulwark)."},

    {id:"matryoshka", name:"Matryoshka (Russia)", lane:"influence", r:12,
     note:"Russia-aligned influence operation. Graphika (21 Sep 2026, high confidence) attributed to it fake videos attacking nine people, including Democratic Senate candidates, and fabricated media-branded clips. Described as using themes — corruption, antisemitism — that Trump and Republicans also push."},
    {id:"doppelganger", name:"Doppelgänger / SDA", lane:"influence", r:11,
     note:"Russian campaign run by the Social Design Agency (US/EU sanctioned) that clones real news sites. Alethea (Oct 2026, high confidence) found 50+ fake accounts and 1,000+ bots pushing 150,000+ posts around US, Israeli and French elections."},
    {id:"spamouflage", name:"Spamouflage (China)", lane:"influence", r:11,
     note:"China-linked operating network. Graphika: in 2026 it amplified policy debates (data-center power costs, tariffs) and harassed South Dakota legislators over a COVID-compensation resolution — not candidate-targeted."},
    {id:"portalkombat", name:"Portal Kombat", lane:"influence", r:11,
     note:"Pro-Kremlin website network; Graphika found sites linked to it sharing material about US travel and ticket restrictions around the 2026 World Cup."},
    {id:"influence_midterms2026", name:"2026 US midterms", lane:"influence", r:12,
     note:"The target: foreign influence operations in the 2026 US election environment (Graphika)."},

    {id:"dialog", name:"Dialog", lane:"dialog", r:19,
     note:"Invitation-only network co-founded in 2006 by Peter Thiel and Auren Hoffman (SafeGraph / LiveRamp) and described by Axios as 'often compared to a tech-era Bilderberg'. Off-the-record annual retreats with pre-assigned seating, moderators and strict non-attribution rules. Past venues: Ritz-Carlton Dove Mountain (Arizona) and the San Clemente Palace (Venice). It never published a membership list until the June 2026 leak. Self-described as 'bipartisan'."},
    {id:"auren_hoffman", name:"Auren Hoffman", lane:"dialog", r:13,
     note:"Dialog chairman; founder of SafeGraph and LiveRamp. Co-founded Dialog with Thiel in 2006."},
    {id:"dialog_leak", name:"Dialog leak (June 2026)", lane:"dialog", r:15,
     note:"15–16 June 2026: Swiss hacktivist maia arson crimew found a directory of 113 names embedded in the page source of dialog.org; WIRED verified it on 16 June. A separate 2026 retreat registration list named 222 people. Caveat, stated by crimew and by reporters: the directory does not say whether a listed person is a member, a speaker or a guest."},
    {id:"crimew", name:"maia arson crimew", lane:"dialog", r:12,
     note:"Swiss security researcher and hacktivist; previously surfaced the US no-fly list (2023) and the Verkada camera breach. Published the Dialog directory on 15 June 2026, labelled the 113 names 'alleged members', and noted the list is checkable against Wayback Machine snapshots."},
    {id:"dialog_campus", name:"Dialog campus (NoVa)", lane:"dialog", r:12,
     note:"Axios (7 Aug 2025): Dialog is preparing a real-estate purchase and a campus in the Washington DC suburbs — a fixed address for a group that met in Arizona and Venice."},
    {id:"dialog_dublin", name:"Dialog retreat 2026 (Dublin)", lane:"dialog", r:12,
     note:"The 2026 retreat, near Dublin in August, with 222 names on the registration list. Reported session titles included 'Navigating WWIII' and 'Build a Cult'."},
    {id:"dialog_grade", name:"Dialog grading (A/B/C)", lane:"dialog", r:11,
     note:"Leaked vetting data: prospective attendees get a letter grade A, B or C based on wealth, public recognition, perceived influence, assets under management and follower counts. Lower-graded attendees pay full price (retreats can exceed $10,000); higher-graded members get discounts."},
    {id:"bessent", name:"Scott Bessent", lane:"dialog", r:13,
     note:"US Treasury Secretary. Named on Dialog's leaked directory and the 2026 retreat registration list (WIRED)."},
    {id:"cruz", name:"Ted Cruz", lane:"dialog", r:12,
     note:"US Senator, Texas; chairs Commerce, Science and Transportation — the committee with FTC data-privacy jurisdiction. On the Dialog list."},
    {id:"booker", name:"Cory Booker", lane:"dialog", r:12,
     note:"US Senator, New Jersey; identified in secondary reporting as the other senator on the Dialog list."},
    {id:"himes", name:"Jim Himes", lane:"dialog", r:12,
     note:"US Representative, Connecticut; ranking member of the House Intelligence Committee. On the Dialog list."},
    {id:"driscoll", name:"Dan Driscoll", lane:"dialog", r:12,
     note:"US Army Secretary. On the Dialog list."},
    {id:"grynkewich", name:"Gen. Alexus Grynkewich", lane:"dialog", r:13,
     note:"NATO Supreme Allied Commander Europe and head of US European Command (from July 2025). Recorded as attending Dialog gatherings since 2021 — the longest-running military attendee in the leak."},
    {id:"lonsdale", name:"Joe Lonsdale", lane:"dialog", r:12,
     note:"Palantir co-founder and venture capitalist; on the Dialog list."},
    {id:"grinberg", name:"Raffi Grinberg", lane:"dialog", r:10,
     note:"Dialog executive director, per the leaked directory (WIRED)."},
    {id:"kroszner", name:"Randy Kroszner", lane:"dialog", r:10,
     note:"Former Federal Reserve governor; now on the Bank of England's Financial Policy Committee. On the Dialog list."},
    {id:"greenblatt", name:"Jonathan Greenblatt", lane:"dialog", r:10,
     note:"CEO of the Anti-Defamation League; on the Dialog list."},
    {id:"goettler", name:"Peter Goettler", lane:"dialog", r:10,
     note:"President of the Cato Institute; on the Dialog list."},
    {id:"stowers", name:"Ryan Stowers", lane:"dialog", r:10,
     note:"Executive director of the Charles Koch Foundation; on the Dialog list."},
    {id:"myerson", name:"Roger Myerson", lane:"dialog", r:10,
     note:"Nobel laureate economist, University of Chicago; on the Dialog list."},
    {id:"lue", name:"Tom Lue", lane:"dialog", r:10,
     note:"Google DeepMind, frontier AI global affairs; on the Dialog list."},
    {id:"mekhennet", name:"Souad Mekhennet", lane:"dialog", r:10,
     note:"Washington Post national-security correspondent; on the Dialog list."},
    {id:"turki", name:"Turki Al Faisal Al Saud", lane:"dialog", r:11,
     note:"Former Saudi intelligence minister (2001–2005) and ambassador to the US; named in secondary reporting on the Dialog list."},
    {id:"reema", name:"Reema bint Bandar Al Saud", lane:"dialog", r:11,
     note:"Saudi ambassador to the United States; named in secondary reporting on the Dialog list."},
    {id:"levin", name:"Jonathan Levin", lane:"dialog", r:10,
     note:"President of Stanford University; on the 113-name list published by crimew (per The Stanford Daily)."},
    {id:"ezraklein", name:"Ezra Klein", lane:"dialog", r:10,
     note:"Journalist and commentator; on the 113-name list."},
    {id:"paypalmafia", name:"PayPal Mafia (six members)", lane:"dialog", r:11,
     note:"WIRED reported six members of the PayPal Mafia on the Dialog list — the former PayPal founders and early employees who went on to run or back much of Silicon Valley."}
  ];

  const LINKS = [
    {s:"trump", t:"jensen", type:"social", grade:"reported", label:"Repeated White House meetings; Huang joined the Saudi forum and the UK state visit"},
    {s:"jensen", t:"nvidia", type:"appoint", grade:"documented", label:"CEO"},
    {s:"nvidia", t:"inaugural", type:"money", grade:"documented", label:"~$1M to the inaugural committee"},
    {s:"nvidia", t:"chips", type:"money", grade:"reported", label:"Tech partner on the UAE chip framework; up to 500k chips a year"},
    {s:"nvidia", t:"stargate", type:"money", grade:"documented", label:"Named initial technology partner"},
    {s:"nvidia", t:"trump", type:"money", grade:"documented", date:"2025-Q3", label:"15% revenue share on H20 China sales, negotiated down from 20%; Trump opened H200 talks at 50%, settled at 25%"},
    {s:"jensen", t:"pcast", type:"appoint", grade:"reported", label:"Named to PCAST"},
    {s:"ellison", t:"trump", type:"money", grade:"documented", label:"$45M to a pro-Trump group, disclosed in a House letter, Dec 2026"},
    {s:"ellison", t:"oracle", type:"appoint", grade:"documented", label:"Chairman and co-founder; ~40% owner"},
    {s:"oracle", t:"trump", type:"money", grade:"documented", label:"VA electronic-records contract ceiling raised ~$17B to $27B (Aug 2025)"},
    {s:"oracle", t:"stargate", type:"money", grade:"documented", label:"Initial equity funder"},
    {s:"oracle", t:"tiktok", type:"money", grade:"reported", label:"Took a role in the US TikTok joint venture"},
    {s:"ellison", t:"stargate", type:"social", grade:"documented", label:"Stood beside Trump at the announcement"},
    {s:"ellison", t:"pcast", type:"appoint", grade:"reported", label:"Named to PCAST"},
    {s:"ellison", t:"tbi", type:"money", grade:"reported", label:"Funds the Tony Blair Institute (FTM)"},
    {s:"altman", t:"trump", type:"money", grade:"documented", label:"$1M to the inaugural committee"},
    {s:"altman", t:"openai", type:"appoint", grade:"documented", label:"CEO"},
    {s:"openai", t:"stargate", type:"money", grade:"documented", label:"Equity funder and tech partner"},
    {s:"openai", t:"inaugural", type:"money", grade:"documented", label:"$1M"},
    {s:"son", t:"stargate", type:"money", grade:"documented", label:"SoftBank equity funder"},
    {s:"stargate", t:"mgx", type:"money", grade:"documented", label:"MGX is an initial equity funder — the bridge to Abu Dhabi"},
    {s:"sacks", t:"trump", type:"appoint", grade:"documented", label:"White House AI and crypto czar"},
    {s:"sacks", t:"pcast", type:"appoint", grade:"documented", label:"Co-chair"},
    {s:"kratsios", t:"pcast", type:"appoint", grade:"documented", label:"Co-chair"},
    {s:"zuck", t:"inaugural", type:"money", grade:"documented", label:"$1M (via Meta)"},
    {s:"zuck", t:"pcast", type:"appoint", grade:"reported", label:"Named to PCAST"},
    {s:"andreessen", t:"pcast", type:"appoint", grade:"reported", label:"Named to PCAST"},
    {s:"brin", t:"pcast", type:"appoint", grade:"reported", label:"Named to PCAST"},
    {s:"su", t:"pcast", type:"appoint", grade:"reported", label:"Named to PCAST"},
    {s:"su", t:"trump", type:"money", grade:"reported", label:"AMD agreed to the same 15% China revenue share on MI308"},
    {s:"dell", t:"pcast", type:"appoint", grade:"reported", label:"Named to PCAST"},
    {s:"tiktok", t:"mgx", type:"money", grade:"reported", label:"MGX among three 15% investors in the US joint venture (Dec 2025)"},
    {s:"tiktok", t:"trump", type:"appoint", grade:"reported", label:"Deal cleared by executive order"},
    {s:"srivastava", t:"witkoff", type:"social", grade:"reported", label:"Worked with him on Iran-related matters since at least April (FT)"},
    {s:"srivastava", t:"kushner", type:"social", grade:"reported", label:"Worked with him on Iran-related matters since at least April (FT)"},
    {s:"srivastava", t:"trump", type:"money", grade:"reported", label:"Major donor to the Trump-run Kennedy Center"},
    {s:"thiel", t:"palantir", type:"appoint", grade:"documented", label:"Chairman and co-founder"},
    {s:"lonsdale", t:"palantir", type:"appoint", grade:"documented", label:"Co-founder"},

    {s:"trump", t:"lutnick", type:"appoint", grade:"documented", label:"Commerce Secretary"},
    {s:"lutnick", t:"cantor", type:"money", grade:"documented", label:"Former CEO; firm now run by his sons; his interests transferred to trusts for his children (May 2025)"},
    {s:"lutnick", t:"brandon_lutnick", type:"social", grade:"documented", label:"Father and son"},
    {s:"lutnick", t:"kyle_lutnick", type:"social", grade:"documented", label:"Father and son"},
    {s:"brandon_lutnick", t:"cantor", type:"appoint", grade:"documented", label:"Chairman and CEO"},
    {s:"kyle_lutnick", t:"cantor", type:"appoint", grade:"documented", label:"Executive vice chairman"},
    {s:"cantor", t:"nvidia", type:"money", grade:"reported", label:"Holds ~$1B in Nvidia stock; company says most hedges client equity swaps (Dec 2026 Senate scrutiny)"},
    {s:"lutnick", t:"nvidia", type:"legal", grade:"reported", label:"Senate Banking hearing: questions on his handling of an Nvidia-chip investigation and on whether China export decisions benefited Cantor"},
    {s:"cantor", t:"tether", type:"money", grade:"reported", label:"Convertible bond in Tether's holding company, up to $600M with a right to a 5% stake"},
    {s:"demdefend", t:"lutnick", type:"legal", grade:"reported", label:"Report: divestiture into trusts for his children does not disentangle him; 'exploiting' Commerce authorities in ways favouring Cantor and its clients"},
    {s:"demdefend", t:"cantor", type:"legal", grade:"reported", label:"Named in the Democracy Defenders Fund report"},
    {s:"lutnick", t:"trump", type:"money", grade:"documented", label:"Wealthiest cabinet in modern history — at least 13 billionaires across the administration (ABC News)"},

    {s:"trump", t:"blanche", type:"appoint", grade:"documented", label:"Nominated 3 June 2026; confirmed 50–49 on 8 Aug 2026; sworn in 10 Aug 2026"},
    {s:"blanche", t:"bondi", type:"appoint", grade:"documented", label:"Succeeded Pam Bondi as Attorney General"},
    {s:"blanche", t:"bove", type:"social", grade:"documented", label:"Bove administered the oath of office at the White House"},
    {s:"blanche", t:"comey", type:"legal", grade:"reported", label:"Oversaw the investigation of Trump foes; Comey indicted April 2026"},
    {s:"blanche", t:"trump", type:"money", grade:"reported", label:"Nomination stalled over the IRS lawsuit settlement; moved only after the $1.8B ally-compensation fund was rescinded in writing"},
    {s:"blanche", t:"clemency", type:"legal", grade:"reported", label:"Second-term clemency and DOJ investigations as AG"},

    {s:"netanyahu", t:"trump", type:"social", grade:"reported", fault:true, label:"Aug 2026: 'Israel rejects the 15-point document' — Netanyahu refused to withdraw from Gaza or accept a Palestinian state"},
    {s:"netanyahu", t:"boardofpeace", type:"legal", grade:"reported", label:"Rejected the 15-point Gaza plan endorsed by Hamas; Israel's endorsement of the 20-point plan dated to his tenure"},
    {s:"netanyahu", t:"eisenkot", type:"social", grade:"reported", label:"Succeeded as prime minister by Dec 2026"},
    {s:"eisenkot", t:"boardofpeace", type:"legal", grade:"reported", label:"Gave the Board of Peace 'several weeks' ahead of a Trump meeting"},
    {s:"eisenkot", t:"trump", type:"social", grade:"reported", label:"Due to meet Trump over the Gaza plan"},
    {s:"trump", t:"boardofpeace", type:"appoint", grade:"documented", label:"Announced January 2026 to run Gaza's administration, security and rebuilding"},
    {s:"blair", t:"boardofpeace", type:"appoint", grade:"documented", label:"Sits on Trump's Gaza 'Board of Peace'"},
    {s:"tbi", t:"blair", type:"social", grade:"documented", label:"His institute"},
    {s:"tbi", t:"boardofpeace", type:"social", grade:"reported", label:"Pushed the European Commission and policymakers to back Trump's Gaza plans (FTM)"},
    {s:"boardofpeace", t:"trump", type:"appoint", grade:"documented", label:"Trump's body"},
    {s:"netanyahu", t:"elbit", type:"money", grade:"reported", label:"Israel's largest arms manufacturer under his government's Gaza campaign"},

    {s:"trump", t:"dana_white", type:"social", grade:"documented", label:"Old friend; attended UFC events together; Trump offered him the White House press secretary job in Nov 2026"},
    {s:"dana_white", t:"ufc", type:"appoint", grade:"documented", label:"President and CEO"},
    {s:"dana_white", t:"ufc_whitehouse", type:"event", grade:"documented", label:"Staged the 2026 White House South Lawn card"},
    {s:"ufc", t:"ufc_whitehouse", type:"event", grade:"documented", label:"Footed the bill, installed temporary seating, pays for damaged grass"},
    {s:"ufc_whitehouse", t:"trump", type:"social", grade:"documented", label:"Held around America's 250th and Trump's 80th birthday (June 2026); seeded at MSG, Nov 2024"},
    {s:"dana_white", t:"manosphere", type:"social", grade:"reported", label:"NYT (Mar 2025): 'helped define a new, masculinist American mainstream'; White: 'if that puts me in the manosphere, then I guess I'm in'"},
    {s:"ufc", t:"ellison", type:"money", grade:"reported", label:"Paramount's offer for TKO beat Wall Street expectations by ~20%; White doesn't think Ellison's Trump relationship factored in"},
    {s:"maga_influencers", t:"trump", type:"social", grade:"reported", label:"Influencers with podcasts and big followings are now a route to the president's attention"},
    {s:"maga_influencers", t:"maga_media", type:"social", grade:"reported", label:"Blur the line between consulting, advocacy and journalism"},
    {s:"wsj_severns", t:"maga_influencers", type:"social", grade:"reported", label:"WSJ reporting on corporate and foreign interests paying pro-Trump influencers"},
    {s:"maga_influencers", t:"inaugural", type:"money", grade:"reported", label:"Corporate and foreign money funding MAGA online advocacy"},

    {s:"trump", t:"cz", type:"appoint", grade:"documented", label:"Full pardon, October 2025"},
    {s:"cz", t:"binance", type:"appoint", grade:"documented", label:"Founder; still a major shareholder"},
    {s:"binance", t:"wlf", type:"money", grade:"reported", label:"Listed and promoted USD1, and reportedly helped build its tech"},
    {s:"binance", t:"usd1", type:"money", grade:"documented", label:"Settled the MGX investment in USD1"},
    {s:"cz", t:"trump", type:"social", grade:"documented", label:"Trump: 'I don't know him. I know nothing about the guy'"},
    {s:"trump", t:"ulbricht", type:"appoint", grade:"documented", label:"Full pardon, 21 Jan 2025 — promised at the Libertarian convention"},
    {s:"trump", t:"joh", type:"appoint", grade:"documented", label:"Pardoned 1 Dec 2025; was serving 45 years for cocaine trafficking"},
    {s:"joh", t:"stone", type:"social", grade:"reported", label:"Stone delivered his clemency letter (AP)"},
    {s:"stone", t:"trump", type:"social", grade:"documented", label:"Longtime ally"},
    {s:"clemency", t:"trump", type:"appoint", grade:"documented", label:"The pardon power"},
    {s:"clemency", t:"ulbricht", type:"legal", grade:"documented", label:"Granted"},
    {s:"clemency", t:"joh", type:"legal", grade:"documented", label:"Granted"},
    {s:"clemency", t:"cz", type:"legal", grade:"documented", label:"Granted"},
    {s:"clemency", t:"santos", type:"legal", grade:"documented", label:"Sentence commuted"},
    {s:"clemency", t:"cuellar", type:"legal", grade:"documented", label:"Pardoned before trial, Dec 2025"},

    {s:"yarvin", t:"vance", type:"doctrine", grade:"reported", label:"Named in a 2021 podcast on replacing the federal workforce"},
    {s:"yarvin", t:"thiel", type:"doctrine", grade:"reported", label:"Patron / house-ideologue relationship"},
    {s:"thiel", t:"vance", type:"money", grade:"reported", label:"Leading career donor; introduced Vance to Trump in 2021"},
    {s:"vance", t:"roberts", type:"doctrine", grade:"documented", label:"Foreword to Roberts' Dawn's Early Light"},
    {s:"roberts", t:"heritage", type:"doctrine", grade:"documented", label:"Heritage president; Project 2025 architect"},
    {s:"heritage", t:"trump", type:"doctrine", grade:"reported", label:"Agenda partially implemented 2025–26: agency dismantling, Schedule F"},
    {s:"leo", t:"heritage", type:"money", grade:"reported", label:"Teneo on the Project 2025 advisory board; Leo network funding into aligned groups"},
    {s:"rockbridge", t:"heritage", type:"doctrine", grade:"reported", label:"Staffing pillar mirrors Project 2025"},
    {s:"thiel", t:"rockbridge", type:"money", grade:"reported", label:"Aligned donor network"},
    {s:"sovereign", t:"yarvin", type:"social", grade:"alleged", label:"Scene venue; funding link unconfirmed"},
    {s:"yarvin", t:"trump", type:"doctrine", grade:"reported", fault:true, label:"2026 rupture: called for Trump's resignation over insufficient transformation"},
    {s:"trump", t:"vance", type:"social", grade:"documented", label:"Running mates, 2024 ticket"},
    {s:"thiel", t:"trump", type:"social", grade:"reported", fault:true, label:"2016 alliance, later friction (reported)"},

    {s:"trump", t:"trumporg", type:"social", grade:"documented", label:"Family business; sons run it day to day"},
    {s:"trump", t:"donjr", type:"social", grade:"documented", label:"Father and son"},
    {s:"trump", t:"eric", type:"social", grade:"documented", label:"Father and son"},
    {s:"trump", t:"ivanka", type:"social", grade:"documented", label:"Father and daughter"},
    {s:"trump", t:"tiffany", type:"social", grade:"documented", label:"Father and daughter"},
    {s:"ivanka", t:"kushner", type:"social", grade:"documented", label:"Married 2009"},
    {s:"kushner", t:"trump", type:"social", grade:"documented", label:"Son-in-law; senior adviser, then envoy"},
    {s:"charleskushner", t:"kushner", type:"social", grade:"documented", label:"Father and son"},
    {s:"charleskushner", t:"trump", type:"appoint", grade:"documented", label:"Appointed ambassador to France, 2025"},
    {s:"tiffany", t:"boulos", type:"social", grade:"documented", label:"Father-in-law"},
    {s:"boulos", t:"trump", type:"appoint", grade:"reported", label:"Senior adviser on Arab and Middle Eastern affairs"},
    {s:"trump", t:"witkoff", type:"appoint", grade:"documented", label:"Middle East envoy"},
    {s:"witkoff", t:"wlf", type:"money", grade:"documented", label:"Co-founder with his son Zach"},
    {s:"witkoff", t:"zachwitkoff", type:"social", grade:"documented", label:"Father and son"},
    {s:"kushner", t:"affinity", type:"money", grade:"documented", label:"Founded the firm the day after leaving the White House"},
    {s:"trump", t:"evt1993", type:"social", grade:"documented", label:"Wedding at the Plaza Hotel"},
    {s:"donjr", t:"evt2005", type:"social", grade:"documented", label:"Wedding, 2005"},
    {s:"donjr", t:"bettina", type:"social", grade:"documented", label:"Married May 2026"},
    {s:"bettina", t:"evt2026", type:"social", grade:"documented", label:"Bahamas wedding celebration"},
    {s:"donjr", t:"evt2026", type:"social", grade:"documented", label:"Groom"},
    {s:"eric", t:"wlf", type:"appoint", grade:"reported", label:"Signed the $500M Aryam share purchase for World Liberty (WSJ)"},
    {s:"eric", t:"trumporg", type:"social", grade:"documented", label:"Executive vice president"},

    {s:"kushner", t:"affinity", type:"money", grade:"documented", label:"Sole owner"},
    {s:"affinity", t:"pif", type:"money", grade:"documented", label:"$2B commitment, 2021, over the fund's own panel objection (reported)"},
    {s:"affinity", t:"qia", type:"money", grade:"documented", label:"Qatari sovereign capital"},
    {s:"affinity", t:"lunate", type:"money", grade:"reported", label:"~$1.5B added with QIA, December 2024"},
    {s:"affinity", t:"phoenix", type:"money", grade:"reported", label:"Largest holding; cashed out a quarter for $340M+ (CNN)"},
    {s:"affinity", t:"arxis", type:"money", grade:"reported", label:"$32M stake in a US defense contractor (The Atlantic)"},
    {s:"phoenix", t:"elbit", type:"money", grade:"reported", label:"Hundreds of millions into Elbit Systems (CNN)"},
    {s:"mbs", t:"pif", type:"appoint", grade:"documented", label:"Chairs the fund; personally overruled the objection (reported)"},
    {s:"rumayyan", t:"pif", type:"appoint", grade:"documented", label:"Governor"},
    {s:"mbs", t:"trump", type:"social", grade:"reported", label:"White House visit, November 2025"},
    {s:"qatarroyal", t:"trump", type:"money", grade:"documented", date:"2025-Q2", label:"Gifted 747-8 valued near $400M for Air Force One; to transfer to the Trump library"},
    {s:"qia", t:"qataridiar", type:"money", grade:"documented", label:"State-owned real estate arm"},
    {s:"trumporg", t:"qataridiar", type:"money", grade:"documented", label:"Simaisma golf and villa project north of Doha"},
    {s:"trumporg", t:"darGlobal", type:"money", grade:"documented", label:"Dubai tower, Diriyah, Jeddah and Simaisma; $21.9M in 2025 fees from Dar Global"},
    {s:"trumporg", t:"sajwani", type:"money", grade:"documented", label:"Dubai Trump golf club partner; $20B US data-center pledge announced Jan 2025"},
    {s:"trumporg", t:"livgolf", type:"money", grade:"documented", label:"Trump courses paid to host LIV events"},
    {s:"pif", t:"livgolf", type:"money", grade:"documented", label:"PIF finances the tour"},
    {s:"pif", t:"darGlobal", type:"money", grade:"reported", label:"PIF-backed entity is the partner on the Diriyah project"},
    {s:"trumporg", t:"evtGulfTour", type:"money", grade:"reported", label:"Projects in all three countries visited in May 2025"},
    {s:"tahnoon", t:"trump", type:"social", grade:"reported", label:"White House meeting, March 2025"},
    {s:"tahnoon", t:"witkoff", type:"social", grade:"reported", label:"Reported diplomatic allies and business partners"},
    {s:"tahnoon", t:"chips", type:"appoint", grade:"reported", label:"Chip framework announced ~2 months after the World Liberty deal was signed"},
    {s:"tahnoon", t:"lunate", type:"appoint", grade:"reported", label:"NYT: controls companies that oversee Lunate"},
    {s:"g42", t:"chips", type:"money", grade:"reported", label:"Roughly a fifth of the chips were to flow to G42"},
    {s:"trump", t:"chips", type:"appoint", grade:"reported", label:"Administration committed to ~500,000 advanced AI chips a year"},

    {s:"epstein", t:"maxwell", type:"legal", grade:"documented", label:"Convicted co-conspirator, 2021"},
    {s:"epstein", t:"wexner", type:"legal", grade:"documented", label:"Prosecutors: Epstein's wealth largely misappropriated from Wexner"},
    {s:"epstein", t:"black", type:"legal", grade:"documented", label:"~$158M in payments, 2012–17"},
    {s:"epstein", t:"jpm", type:"legal", grade:"documented", label:"Accounts 1998–2013; settlements with USVI and victims"},
    {s:"epstein", t:"db", type:"legal", grade:"documented", label:"Accounts 2013 until shortly before his death"},
    {s:"epstein", t:"rodlarsen", type:"legal", grade:"reported", label:"Visa letters, a $250,000 order, and $5M in the will"},
    {s:"epstein", t:"acosta", type:"legal", grade:"documented", label:"Signed the 2008 non-prosecution agreement"},
    {s:"epstein", t:"kellen", type:"legal", grade:"documented", label:"Named in prosecution documents as part of the operational core"},
    {s:"epstein", t:"giuffre", type:"legal", grade:"documented", label:"Accuser; her civil suit produced the flight logs"},
    {s:"maxwell", t:"giuffre", type:"legal", grade:"documented", label:"Defendant and plaintiff in Giuffre v. Maxwell"},
    {s:"epstein", t:"flightlogs", type:"legal", grade:"documented", label:"Aircraft whose logs are in the court record"},
    {s:"maxwell", t:"flightlogs", type:"legal", grade:"documented", label:"Named passenger and organizer"},
    {s:"epstein", t:"evt1993", type:"legal", grade:"documented", label:"Photographed at the reception (CNN)"},
    {s:"trump", t:"epstein", type:"social", grade:"documented", label:"Documented 1990s–2000s social ties"},
    {s:"trump", t:"flightlogs", type:"legal", grade:"reported", label:"Listed as a passenger on 1990s flights"},
    {s:"maxwell", t:"evt2010", type:"legal", grade:"documented", label:"Court exhibit placing her in the US during a claimed foreign trip"},

    {s:"wlf", t:"usd1", type:"money", grade:"documented", label:"World Liberty issues the stablecoin"},
    {s:"wlf", t:"trumpcoin", type:"money", grade:"documented", label:"Family crypto ventures launched around the same period"},
    {s:"trumpcoin", t:"trump", type:"money", grade:"documented", label:"Trump-branded token"},
    {s:"dtmarks", t:"trump", type:"money", grade:"documented", label:"Trump family vehicle named in the WSJ reporting"},
    {s:"dtmarks", t:"wlf", type:"money", grade:"reported", label:"~$187M of the Aryam first tranche routed to this entity (WSJ)"},
    {s:"aryam", t:"wlf", type:"money", grade:"reported", date:"2024-Q4", label:"49% stake for $500M, signed before inauguration (WSJ)"},
    {s:"aryam", t:"g42", type:"appoint", grade:"reported", label:"Managed by G42 executives; two of them joined World Liberty's board"},
    {s:"tahnoon", t:"aryam", type:"money", grade:"reported", label:"Backer, per people familiar with the deal"},
    {s:"tahnoon", t:"g42", type:"appoint", grade:"documented", label:"Chairman"},
    {s:"tahnoon", t:"mgx", type:"appoint", grade:"documented", label:"Chairman"},
    {s:"g42", t:"mgx", type:"money", grade:"reported", label:"Joint venture and shared executives"},
    {s:"mgx", t:"usd1", type:"money", grade:"documented", label:"Used USD1 to settle the Binance investment"},
    {s:"mgx", t:"binance", type:"money", grade:"documented", date:"2025-Q2", label:"$2B investment — reported as the largest in a crypto company"},
    {s:"zachwitkoff", t:"wlf", type:"appoint", grade:"documented", label:"CEO and co-founder"},
    {s:"herro", t:"wlf", type:"social", grade:"documented", label:"Co-founder"},
    {s:"folkman", t:"wlf", type:"social", grade:"documented", label:"Co-founder; board observer"},
    {s:"sec_wlf", t:"wlf", type:"legal", grade:"reported", label:"SEC 'matter under inquiry' dated 18 Feb 2025, closed"},
    {s:"sec_wlf", t:"trump", type:"legal", grade:"reported", label:"Closed about a month after the inauguration (POGO records)"},

    {s:"kremlev", t:"iba", type:"appoint", grade:"documented", label:"President since 2020"},
    {s:"iba", t:"gazprom", type:"money", grade:"reported", label:"Funded by the state gas giant"},
    {s:"kremlev", t:"ibchallenger", type:"money", grade:"reported", label:"Payments routed through the Dubai entity (ProPublica)"},
    {s:"ibchallenger", t:"evt2026", type:"money", grade:"reported", label:"Paid for the private-island rental and the fireworks (ProPublica)"},
    {s:"kremlev", t:"evt2026", type:"money", grade:"reported", label:"Hundreds of thousands of dollars; his team helped plan the event"},
    {s:"kremlev", t:"putin", type:"social", grade:"documented", label:"Order of Friendship; travelled in Putin's China delegation"},
    {s:"kremlev", t:"donjr", type:"social", grade:"documented", label:"'A personal friend of Don'; Trump Jr: 'I am proud to call Umar not only a leader, but a friend'"},
    {s:"trump", t:"evt2026", type:"social", grade:"reported", label:"'Totally allowed… as I understand it, he paid him back'"},
    {s:"rybolovlev", t:"trump", type:"money", grade:"documented", label:"Bought Trump's Palm Beach mansion for $95M in 2008"},
    {s:"patron2005", t:"evt2005", type:"event", grade:"alleged", label:"Afterparty reportedly paid for by a Russian businessman"},
    {s:"putin", t:"kushner", type:"social", grade:"reported", label:"NYT: pitched Kushner and Witkoff a sale of Lukoil's foreign assets (Oct 2026)"},
    {s:"putin", t:"witkoff", type:"social", grade:"reported", label:"NYT: pitched Kushner and Witkoff a sale of Lukoil's foreign assets (Oct 2026)"},
    {s:"putin", t:"lukoil", type:"money", grade:"reported", label:"NYT: pitched the sale of Lukoil's foreign assets (Oct 2026)"},

    {s:"db_leak", t:"db", type:"legal", grade:"documented", label:"'Inside Deutsche Bank': 15M+ documents, 230+ journalists at 56 outlets (FTM)"},
    {s:"db_leak", t:"trump", type:"legal", grade:"reported", label:"DB assured US authorities after 2016 that Trump had 'no bank-related connections' to Russia; files suggest otherwise"},
    {s:"db_leak", t:"wingman", type:"legal", grade:"reported", label:"The leak led reporters to a trial exposing the Wingman network"},
    {s:"wingman", t:"trump", type:"legal", grade:"reported", label:"FTM: links to the Kremlin, Viktor Orbán and Trump's chief of staff"},
    {s:"db", t:"mkb", type:"money", grade:"reported", label:"MKB described as a Deutsche Bank partner and a gateway for Russian money (FTM)"},
    {s:"danske", t:"db_leak", type:"legal", grade:"reported", label:"Danske branch transactions were flagged by Deutsche Bank to authorities (Berlingske/FTM)"},
    {s:"danske", t:"trump", type:"money", grade:"reported", label:"Suspicious transactions from Danske's branch to Trump; one weeks before he announced candidacy"},
    {s:"deripaska", t:"trump", type:"money", grade:"reported", label:"Pandora Papers: Kremlin-linked cash via an Albanian right-wing party paid a Trump fixer (FTM)"},
    {s:"cta_registry", t:"trump", type:"legal", grade:"reported", label:"Treasury announced (Aug 2026) it would destroy the shell-company ownership registry and its data"},

    {s:"matryoshka", t:"influence_midterms2026", type:"event", grade:"reported", label:"Fake videos targeting nine people incl. Democratic Senate candidates (Graphika, Sep 2026)"},
    {s:"doppelganger", t:"influence_midterms2026", type:"event", grade:"reported", label:"Fake accounts and bots pushing fabricated news around US elections (Alethea, Oct 2026)"},
    {s:"spamouflage", t:"influence_midterms2026", type:"event", grade:"reported", label:"Amplified policy debates; not candidate-targeted (Graphika)"},
    {s:"portalkombat", t:"influence_midterms2026", type:"event", grade:"reported", label:"Pro-Kremlin sites shared World Cup travel-restriction material (Graphika)"},
    {s:"matryoshka", t:"trump", type:"social", grade:"alleged", label:"Graphika note: Russian-run accounts reportedly active in MAGA X communities"},

    {s:"inaugural", t:"trump", type:"money", grade:"documented", label:"$239M inaugural fund, more than double the prior record"},
    {s:"adelson", t:"trump", type:"money", grade:"documented", label:"$100M+ to the 2024 campaign; $1M to the inauguration"},
    {s:"adelson", t:"inaugural", type:"money", grade:"documented", label:"$1M"},
    {s:"mellon", t:"trump", type:"money", grade:"documented", label:"One of the largest 2024 campaign donors"},
    {s:"musk", t:"trump", type:"money", grade:"documented", label:"Roughly $250M+ backing the 2024 campaign"},
    {s:"musk", t:"vance", type:"social", grade:"reported", label:"Reported to have lobbied for Vance as VP pick"},
    {s:"griffin", t:"inaugural", type:"money", grade:"documented", label:"$1M"},
    {s:"bigtech", t:"inaugural", type:"money", grade:"documented", label:"~$1M each from Meta, Amazon, Google, Apple, Nvidia, OpenAI, Qualcomm, Uber"},
    {s:"pilgrims", t:"inaugural", type:"money", grade:"documented", label:"$5M — the largest single inaugural donor"},
    {s:"ripple", t:"inaugural", type:"money", grade:"documented", label:"~$4.9M"},
    {s:"robinhood", t:"inaugural", type:"money", grade:"documented", label:"$2M"},
    {s:"isaacman", t:"inaugural", type:"money", grade:"documented", label:"$2M; NASA administrator nominee"},
    {s:"stephens", t:"inaugural", type:"money", grade:"documented", label:"$4M; ambassador to the UK nominee"},
    {s:"pratt", t:"inaugural", type:"money", grade:"documented", label:"$2M"},
    {s:"donorstrust", t:"visegrad24", type:"money", grade:"reported", label:"$350,000 channelled through a foundation to support Visegrad24 (FTM)"},
    {s:"dsa_pressure", t:"trump", type:"legal", grade:"reported", label:"Trump allies target European NGOs enforcing the Digital Services Act (FTM)"},
    {s:"pe_401k", t:"trump", type:"appoint", grade:"reported", label:"Administration rule opening 401(k) plans to private equity (The Lever)"},

    {s:"dialog", t:"thiel", type:"social", grade:"documented", label:"Co-founded Dialog with Auren Hoffman in 2006"},
    {s:"dialog", t:"auren_hoffman", type:"appoint", grade:"documented", label:"Chairman; co-founder"},
    {s:"crimew", t:"dialog_leak", type:"legal", grade:"documented", label:"Found and published the 113-name directory on 15 June 2026"},
    {s:"dialog_leak", t:"dialog", type:"legal", grade:"documented", label:"Directory embedded in dialog.org page source; verified by WIRED (16 June 2026)"},
    {s:"dialog", t:"dialog_campus", type:"event", grade:"reported", label:"Axios: real-estate purchase and campus in the DC suburbs (Aug 2025)"},
    {s:"dialog", t:"dialog_dublin", type:"event", grade:"reported", label:"2026 retreat near Dublin, 222 registrants, sessions incl. 'Navigating WWIII' and 'Build a Cult'"},
    {s:"dialog", t:"dialog_grade", type:"event", grade:"reported", label:"Leaked vetting data: prospective attendees graded A, B or C"},
    {s:"dialog", t:"bessent", type:"social", grade:"reported", label:"Named in the Dialog directory and the 2026 retreat registration list (WIRED)"},
    {s:"dialog", t:"cruz", type:"social", grade:"reported", label:"Named in the Dialog directory (WIRED)"},
    {s:"dialog", t:"booker", type:"social", grade:"reported", label:"On the 113-name list reported by crimew"},
    {s:"dialog", t:"himes", type:"social", grade:"reported", label:"Named in the Dialog directory (WIRED)"},
    {s:"dialog", t:"driscoll", type:"social", grade:"reported", label:"Named in the Dialog directory (WIRED)"},
    {s:"dialog", t:"grynkewich", type:"social", grade:"reported", label:"Attending Dialog gatherings since 2021 (WIRED)"},
    {s:"dialog", t:"lonsdale", type:"social", grade:"reported", label:"Named in the Dialog directory (WIRED)"},
    {s:"dialog", t:"grinberg", type:"appoint", grade:"reported", label:"Dialog executive director (leaked directory)"},
    {s:"dialog", t:"kroszner", type:"social", grade:"reported", label:"Named in the Dialog directory (WIRED)"},
    {s:"dialog", t:"greenblatt", type:"social", grade:"reported", label:"Named in the Dialog directory (WIRED)"},
    {s:"dialog", t:"goettler", type:"social", grade:"reported", label:"Named in the Dialog directory (WIRED)"},
    {s:"dialog", t:"stowers", type:"social", grade:"reported", label:"Named in the Dialog directory (WIRED)"},
    {s:"dialog", t:"myerson", type:"social", grade:"reported", label:"Named in the Dialog directory (WIRED)"},
    {s:"dialog", t:"lue", type:"social", grade:"reported", label:"Named in the Dialog directory (WIRED)"},
    {s:"dialog", t:"mekhennet", type:"social", grade:"reported", label:"Named in the Dialog directory (WIRED)"},
    {s:"dialog", t:"turki", type:"social", grade:"reported", label:"Former Saudi intelligence minister; on the Dialog list (secondary reporting)"},
    {s:"dialog", t:"reema", type:"social", grade:"reported", label:"Saudi ambassador to the US; on the Dialog list (secondary reporting)"},
    {s:"dialog", t:"levin", type:"social", grade:"reported", label:"Stanford president; on the 113-name list (Stanford Daily)"},
    {s:"dialog", t:"ezraklein", type:"social", grade:"reported", label:"On the 113-name list (Stanford Daily)"},
    {s:"dialog", t:"paypalmafia", type:"social", grade:"reported", label:"Six PayPal Mafia members on the Dialog list (WIRED)"},
    {s:"dialog", t:"musk", type:"social", grade:"reported", label:"Named on the 113-name directory"},
    {s:"dialog", t:"kushner", type:"social", grade:"reported", label:"Named on the directory"},
    {s:"bessent", t:"trump", type:"appoint", grade:"documented", label:"US Treasury Secretary"},
    {s:"driscoll", t:"trump", type:"appoint", grade:"documented", label:"US Army Secretary"},
    {s:"grynkewich", t:"driscoll", type:"social", grade:"reported", label:"Both on the Dialog list — NATO's top general and the Army Secretary in the same room"},

    /* --- missing-node connections (addendum v6) --- */
    {s:"czechpass", t:"cyprus", type:"money", grade:"documented", label:"Cyprus investment-citizenship programme and the wider golden-passport market"},
    {s:"czechpass", t:"dubaix", type:"money", grade:"reported", label:"Investment-citizenship conduits can route sanctioned and politically-exposed wealth into Dubai real estate"},
    {s:"salesforce_gov", t:"dhs_social_media", type:"money", grade:"documented", label:"Agency CRM and case-management contracts across DHS components"},
    {s:"adobe_sign_gov", t:"dhs_social_media", type:"money", grade:"reported", label:"Electronic forms and signatures used in enforcement and immigration workflows"},
    {s:"draghos", t:"smartcity_sensors", type:"appoint", grade:"documented", label:"Industrial-control and infrastructure-monitoring systems within the connected-state technology stack"}
    
  ];

  const SOURCES = [
    {t:"WIRED — the Dialog leak", u:"https://www.wired.com", d:"Dell Cameron and Yulia Almazova verified the leaked 113-name directory and 2026 retreat registration list (16 June 2026)."},
    {t:"Axios — Dialog's DC campus", u:"https://www.axios.com/2025/08/07/dialog-secret-network-thiel-hoffman", d:"Scoop on Dialog's plan to buy a campus in the DC suburbs; describes the group as a tech-era Bilderberg."},
    {t:"maia arson crimew", u:"https://maia.crimew.gay", d:"The Swiss researcher who found the directory in dialog.org's page source and published the 113 names on 15 June 2026."},
    {t:"OCCRP", u:"https://www.occrp.org", d:"Organized Crime and Corruption Reporting Project: 75+ member centers across borders; transnational crime, corruption and the enablers around them."},
    {t:"ICIJ", u:"https://www.icij.org", d:"Panama/Pandora Papers, Dubai Unlocked, Cyprus Confidential — the leak-driven map of offshore financial networks."},
    {t:"C4ADS", u:"https://c4ads.org", d:"Data-driven illicit-network analysis; obtained the Dubai property data at the heart of Dubai Unlocked (with OCCRP, E24, ICIJ and 70+ outlets)."},
    {t:"Bellingcat — Online Investigation Toolkit", u:"https://bellingcat.gitbook.io/toolkit", d:"Curated directory of OSINT databases and tools; Bellingcat's own investigations and guides."},
    {t:"ProPublica", u:"https://www.propublica.org", d:"US power and money: the Kremlev wedding reporting, and a searchable database of financial disclosures for 1,500+ Trump appointees (Mar 2026)."},
    {t:"The Intercept", u:"https://theintercept.com", d:"US national-security and accountability reporting."},
    {t:"The Lever", u:"https://www.levernews.com", d:"Money-in-politics reporting; e.g. the 401(k) private-equity rule and its donor roots."},
    {t:"More Perfect Union", u:"https://moreperfectunion.us", d:"Worker- and money-focused US accountability journalism."},
    {t:"Follow the Money (FTM)", u:"https://www.ftm.eu", d:"European investigative platform: the Inside Deutsche Bank leak, Orbán-linked banking, Pandora Papers, Bill-Gaza lobbying, EU DSA pressure."},
    {t:"The Sentry", u:"https://thesentry.org", d:"Investigations of corruption and illicit finance in conflict economies; enablers, sanctions, asset recovery."},
    {t:"InSight Crime", u:"https://insightcrime.org", d:"Organized-crime reporting across Latin America."},
    {t:"Global Witness", u:"https://www.globalwitness.org", d:"Corruption, conflict resources and extractive-industry accountability."},
    {t:"The Bureau of Investigative Journalism (TBIJ)", u:"https://www.thebureauinvestigates.com", d:"UK-based not-for-profit investigative newsroom."},
    {t:"DFRLab", u:"https://dfrlab.org", d:"Atlantic Council's digital forensic research lab — influence operations and disinformation."},
    {t:"Advance Democracy", u:"https://advancedemocracy.org", d:"Non-profit investigating disinformation and foreign influence."},
    {t:"EU DisinfoLab", u:"https://www.disinfo.eu", d:"EU-focused research on disinformation networks."},
    {t:"Graphika", u:"https://www.graphika.com", d:"Network-analysis firm mapping influence operations (Matryoshka, Doppelgänger, Spamouflage, Portal Kombat)."},
    {t:"LittleSis", u:"https://littlesis.org", d:"Community-edited power database: boards, donations, ownership, lobbying. Every profile links to its sources; API and JSON downloads."},
    {t:"Oligrapher (LittleSis)", u:"https://littlesis.org/oligrapher", d:"LittleSis's own network-map builder — the closest thing to a standard for power maps; you can build and publish your own."},
    {t:"Epstein Exposed — Network Map", u:"https://epsteinexposed.com/network", d:"Interactive force graph of 600–1,500+ people computed from shared flights, documents, emails and photo co-appearances; includes a degrees-of-separation pathfinder."},
    {t:"Jmail Suite", u:"https://jmail.world/", d:"Epstein archive built from the DOJ and House Oversight releases: Jmail, JDrive, JFlights, JPhotos — searchable, with flight logs and manifests."},
    {t:"Take Care Ledger — Trump Org Foreign Deals", u:"https://takecareledger.com/articles/trump-organization-foreign-deals", d:"Chronology of Trump Organization foreign deals with disclosure figures — $60M in 2025 foreign fees, $38M from Gulf developers."},
    {t:"The Kushner Report", u:"https://the.kushner.report", d:"Independent research ledger on the Kushner family and their network; every claim links to its sources."},
    {t:"Democracy Defenders Fund — Lutnick", u:"https://www.democracydefendersfund.org/resource/lutnick-financial-interests-and-family-ties", d:"Report on Lutnick's divestiture into trusts for his children and Commerce decisions favouring Cantor."},
    {t:"OpenCorporates", u:"https://opencorporates.com", d:"Company records across 140+ jurisdictions — the layer you need for vehicles like Aryam Investment 1 or DT Marks DEFI LLC."},
    {t:"surveillancewatch.io", u:"https://surveillancewatch.io", d:"Your existing vendor/funder database — useful for the parts of this network that sell into the state."}
    
  ];
  /* ============ ADDENDUM v2 ============ */

  NODES.push(
    {id:"cairo", name:"Egypt / Cairo", lane:"admin", r:11,
     note:"December 2026: agreed with Trump's Board of Peace to train a new civilian Gaza police force in Egypt, with training developed alongside the NCAG (BBC, 18 Dec 2026)."},
    {id:"ncag", name:"NCAG (Gaza administration)", lane:"admin", r:11,
     note:"National Committee for the Administration of Gaza — the body meant to take over governance of Gaza from Hamas under the US-backed plan; co-developing the police force with the Board of Peace and Cairo."},
    {id:"catz", name:"Safra Catz (Oracle)", lane:"tech", r:10,
     note:"Oracle CEO. Named on the PCAST roster in this file's own tech-lane notes (Zuckerberg, Huang, Ellison, Andreessen, Brin, Catz, Dell, Su)."},
    {id:"dellison", name:"David Ellison (Paramount Skydance)", lane:"media", r:11,
     note:"Larry Ellison's son; runs Paramount Skydance. Paramount's offer for TKO/UFC beat Wall Street expectations by about 20% (Wolfe Research)."},
    {id:"kennedycenter", name:"Kennedy Center (Trump-run)", lane:"trump", r:11,
     note:"The Kennedy Center under Trump's chairmanship; Gaurav Srivastava is described as a major donor."},
    {id:"jan6", name:"Jan 6 defendants", lane:"pardons", r:12,
     note:"Roughly 1,500 defendants granted clemency in the second term — the largest single block of the 2025–26 pardon record."},
    {id:"orban", name:"Viktor Orbán", lane:"enablers", r:11,
     note:"Hungarian PM. FTM's Wingman reporting cites Kremlin and Orbán links; MKB Bank is described as Orbán-linked."},
    {id:"g42execs", name:"G42 executives", lane:"crypto", r:10,
     note:"G42 general counsel Martin Edelman and CEO Peng Xiao; both took board seats at World Liberty Financial."},
    {id:"justinsun", name:"Justin Sun (Tron)", lane:"crypto", r:12,
     note:"Tron founder. Listed by a company-data aggregator as a World Liberty Financial investor: ~$30M angel round, Dec 2024; Tron appears on a $300M ICO line alongside Syed Sameer / Sameer Group (Oct 2024). Aggregator source, not yet tied to a filing or news report."},
    {id:"dwflabs", name:"DWF Labs", lane:"crypto", r:10,
     note:"Crypto market-maker listed by the same aggregator as a World Liberty Financial investor: ~$25M venture round (Apr 2025) and a $250M ICO line (Mar 2025). Unverified."},
    {id:"aqua1", name:"Aqua1 Foundation", lane:"crypto", r:10,
     note:"Listed by the same aggregator as putting ~$100M into World Liberty Financial (Jun 2025). Unverified."}
  );

  LINKS.push(
    /* --- verified this round --- */
    {s:"boardofpeace", t:"cairo", type:"legal", grade:"documented", label:"Dec 2026 agreement to train a new civilian Gaza police force in Egypt (BBC, 18 Dec 2026)"},
    {s:"cairo", t:"ncag", type:"appoint", grade:"documented", label:"Training developed with the NCAG"},
    {s:"boardofpeace", t:"ncag", type:"appoint", grade:"reported", label:"Body intended to take over governance of Gaza from Hamas"},

    /* --- aggregator lead: grade as reported, verify before relying on it --- */
    {s:"wlf", t:"justinsun", type:"money", grade:"reported", label:"~$30M angel round, Dec 2024 (company-data aggregator)"},
    {s:"wlf", t:"dwflabs", type:"money", grade:"alleged", label:"~$25M venture round (Apr 2025) and ~$250M ICO line (Mar 2025) — aggregator, unverified"},
    {s:"wlf", t:"aqua1", type:"money", grade:"alleged", label:"~$100M funding round (Jun 2025) — aggregator, unverified"},
    {s:"justinsun", t:"dwflabs", type:"social", grade:"alleged", label:"Both appear on the same aggregator investor list; no independent confirmation"},

    /* --- gaps closed from your own notes --- */
    {s:"trump", t:"wlf", type:"money", grade:"documented", label:"Trump family held about 60% of World Liberty Financial; affiliated companies received close to $800M"},
    {s:"mellon", t:"inaugural", type:"money", grade:"documented", label:"$1M to the inaugural committee"},
    {s:"isaacman", t:"trump", type:"appoint", grade:"reported", label:"NASA administrator nominee"},
    {s:"stephens", t:"trump", type:"appoint", grade:"reported", label:"Ambassador to the UK nominee"},
    {s:"kratsios", t:"trump", type:"appoint", grade:"documented", label:"Senior technology adviser"},
    {s:"trump", t:"bondi", type:"appoint", grade:"reported", label:"Attorney General before Blanche"},
    {s:"trump", t:"bove", type:"social", grade:"reported", label:"Former Trump lawyer; now a federal appeals court judge"},
    {s:"trump", t:"comey", type:"legal", grade:"reported", fault:true, label:"Trump foe; indicted again April 2026 — the second time since 2025"},
    {s:"acosta", t:"trump", type:"appoint", grade:"documented", label:"Later Trump's Labor Secretary"},
    {s:"jensen", t:"mbs", type:"social", grade:"reported", label:"Joined the Saudi investment forum, May 2025"},
    {s:"evtGulfTour", t:"mbs", type:"money", grade:"reported", label:"Saudi $600B investment pledge and $142B arms package (May 2025)"},
    {s:"rumayyan", t:"livgolf", type:"appoint", grade:"documented", label:"Chair of LIV Golf"},
    {s:"sajwani", t:"trump", type:"social", grade:"documented", label:"January 2025 press conference announcing $20B+ in US data-centre investment"},
    {s:"donjr", t:"trumporg", type:"appoint", grade:"documented", label:"Executive vice president"},
    {s:"vance", t:"rockbridge", type:"doctrine", grade:"reported", label:"Donor-and-staffing network aligned with Thiel and Vance"},
    {s:"sovereign", t:"thiel", type:"money", grade:"alleged", label:"Thiel funding reported but unconfirmed"},
    {s:"aryam", t:"dtmarks", type:"money", grade:"reported", label:"~$187M of the $250M Aryam first tranche routed to Trump family entities (WSJ)"},
    {s:"eric", t:"aryam", type:"money", grade:"reported", label:"Signed the $500M Aryam share purchase for World Liberty (WSJ)"},
    {s:"zachwitkoff", t:"mgx", type:"social", grade:"reported", label:"Announced the $2B MGX/Binance deal in Dubai"},
    {s:"eric", t:"zachwitkoff", type:"social", grade:"documented", label:"Announced the MGX/Binance stablecoin deal together in Dubai"},
    {s:"g42", t:"wlf", type:"appoint", grade:"reported", label:"G42's general counsel and CEO took World Liberty board seats"},
    {s:"iba", t:"evt2026", type:"money", grade:"reported", label:"Afterparties bankrolled through a Dubai IBA entity (ProPublica)"},

    /* --- new nodes wired in --- */
    {s:"oracle", t:"catz", type:"appoint", grade:"documented", label:"CEO"},
    {s:"catz", t:"pcast", type:"appoint", grade:"reported", label:"Named to PCAST"},
    {s:"ellison", t:"dellison", type:"social", grade:"documented", label:"Father and son; David runs Paramount Skydance"},
    {s:"ufc", t:"dellison", type:"money", grade:"reported", label:"Paramount's offer for TKO beat Wall Street expectations by ~20%"},
    {s:"srivastava", t:"kennedycenter", type:"money", grade:"reported", label:"Major donor to the Trump-run Kennedy Center"},
    {s:"trump", t:"kennedycenter", type:"social", grade:"reported", label:"Trump-run institution"},
    {s:"wingman", t:"orban", type:"legal", grade:"reported", label:"FTM: Wingman network links to the Kremlin and Viktor Orbán"},
    {s:"mkb", t:"orban", type:"money", grade:"documented", label:"Orbán-linked Hungarian bank described as a gateway for Russian money"},
    {s:"clemency", t:"jan6", type:"legal", grade:"documented", label:"~1,500 Jan 6 defendants granted clemency"},
    {s:"trump", t:"jan6", type:"appoint", grade:"documented", label:"The clemency grant"},
    {s:"g42", t:"g42execs", type:"appoint", grade:"documented", label:"G42's general counsel and CEO"},
    {s:"g42execs", t:"wlf", type:"appoint", grade:"reported", label:"Took World Liberty board seats"}
    
  );

  SOURCES.push(
    {t:"BBC — Board of Peace and Cairo sign Gaza police deal", u:"https://www.bbc.com/news/articles/ckg5rrpvl33go", d:"Helen Davidson, 18 Dec 2026: Egypt to train a new civilian Gaza police force under an agreement with Trump's Board of Peace and the NCAG."},
    {t:"World Liberty Financial — company profile (aggregator lead)", u:"https://tavily.com/knowledge/company/g20oysZQOxU6", d:"Aggregator profile listing WLFI funding rounds and investors (Aryam, Justin Sun, DWF Labs, Aqua1, Sameer Group)."}
  );
  /* ============ ADDENDUM v3 ============ */

  NODES.push(
    {id:"megaspeed", name:"Megaspeed (Singapore)", lane:"tech", r:11,
     note:"Singapore-based company described as being at the centre of the Nvidia scandal — the focus of Senate questioning over whether advanced chips reached China via third-country data centres (Democracy Now!, 18 Dec 2026)."},
    {id:"warren", name:"Elizabeth Warren", lane:"admin", r:10,
     note:"US Senator (D-MA), Senate Banking Committee. At the 17 Dec 2026 hearing she outlined Cantor Fitzgerald's ties to Nvidia, arguing the firm profits directly and indirectly — including financing data-centre companies that rely on Nvidia chips."},
    {id:"kennedy_sen", name:"John Kennedy", lane:"admin", r:10,
     note:"US Senator (R-LA), Senate Banking Committee. Questioned Lutnick at the 17 Dec 2026 hearing about a Biden-era rule barring remote access to advanced Nvidia chips via third-country data centres such as Megaspeed."},
    {id:"newmark", name:"Newmark Group", lane:"admin", r:10,
     note:"Commercial real-estate services firm. Kyle Lutnick has been a board director since Feb 2025 and its Chief Strategy Officer since May 2026."},
    {id:"bgc", name:"BGC Group", lane:"admin", r:10,
     note:"Financial services and brokerage firm affiliated with the Cantor Fitzgerald group; Brandon Lutnick has been a board director since Feb 2025."},
    {id:"rolf", name:"Rolf (car dealerships)", lane:"patron", r:10,
     note:"Russian car-dealership chain owned by Umar Kremlev; taken over by the Russian state in 2023 (Reuters)."},
    {id:"eu_sanctions", name:"EU sanctions package (Dec 2026)", lane:"enablers", r:11,
     note:"The EU's latest measures targeting Moscow over its war in Ukraine, adopted Thursday 17 Dec 2026. Targeted Umar Kremlev with an asset freeze and travel ban, covering his business interests and his links to the Russian government."}
  );

  LINKS.push(
    /* --- Lutnick / Nvidia / Megaspeed (Democracy Now!, 18 Dec 2026) --- */
    {s:"megaspeed", t:"nvidia", type:"legal", grade:"reported", label:"Described as the company at the centre of the Nvidia scandal"},
    {s:"megaspeed", t:"lutnick", type:"legal", grade:"reported", label:"Lutnick's handling of Megaspeed and the export controls questioned at the Senate hearing"},
    {s:"megaspeed", t:"chips", type:"legal", grade:"reported", label:"Questioned whether advanced chips reached China via third-country data centres"},
    {s:"warren", t:"lutnick", type:"legal", grade:"reported", label:"Senate Banking hearing, 17 Dec 2026: 'How could this happen? Was it incompetence, or was it corruption?'"},
    {s:"warren", t:"cantor", type:"legal", grade:"reported", label:"Outlined Cantor Fitzgerald's ties to Nvidia — financing data-centre companies that rely on Nvidia chips"},
    {s:"kennedy_sen", t:"lutnick", type:"legal", grade:"reported", label:"Senate Banking hearing, 17 Dec 2026: pressed on the Biden-era rule on remote chip access via third countries"},

    /* --- Lutnick family corporate roles (public profiles) --- */
    {s:"kyle_lutnick", t:"newmark", type:"appoint", grade:"documented", label:"Board director since Feb 2025; Chief Strategy Officer since May 2026"},
    {s:"brandon_lutnick", t:"bgc", type:"appoint", grade:"documented", label:"Member of the Board of Directors since Feb 2025"},
    {s:"brandon_lutnick", t:"cantor", type:"appoint", grade:"documented", label:"Also chairs Cantor Fitzgerald's SPACs (Cantor Equity Partners)"},

    /* --- Kremlev: The wedding reporting and the EU sanction (ProPublica, Reuters) --- */
    {s:"kremlev", t:"evt2026", type:"money", grade:"documented", label:"Paid for 'much of' the wedding — hundreds of thousands of dollars in expenses (ProPublica); Trump Jr. later said: 'it was a large amount of money, but this was a man I genuinely love'"},
    {s:"kremlev", t:"evt2026", type:"social", grade:"reported", label:"Attended the wedding with a large entourage of other Russians (ProPublica)"},
    {s:"kremlev", t:"eu_sanctions", type:"legal", grade:"documented", label:"Asset freeze and travel ban, 17 Dec 2026 (Reuters)"},
    {s:"eu_sanctions", t:"rolf", type:"legal", grade:"reported", label:"Sanctions target his business interests; Rolf is a Kremlev-owned chain taken over by the Russian state in 2023"},
    {s:"kremlev", t:"rolf", type:"money", grade:"reported", label:"Owner (Reuters: state took the dealership over in 2023)"},
    {s:"kremlev", t:"putin", type:"legal", grade:"reported", label:"ProPublica (1 Dec 2026): previously unreported ties to the Russian government and military"}
  );

  SOURCES.push(
    {t:"Democracy Now! — Lutnick grilled over Nvidia, chip export policy & Cantor Fitzgerald", u:"https://www.democracynow.org/2026/12/18/lutnick_grilled", d:"Senate Banking Committee hearing, 17 Dec 2026: Warren and Kennedy question Lutnick on China chip exports, Megaspeed and Cantor's Nvidia exposure."},
    {t:"ProPublica — Umar Kremlev's ties to Russia's security services", u:"https://www.propublica.org/article/umar-kremlev-don-jr-wedding-putin-ties", d:"1 Dec 2026: previously unreported ties between Kremlev and the Russian government and military; describes his payment for 'much of' the Trump Jr. wedding."},
    {t:"Reuters via HuffPost — EU sanctions Umar Kremlev", u:"https://www.huffpost.com/entry/umar-kremlev-sanctioned-donald-trump-jr-wedding_n_6b24da34e4b0b676eb4b8e38", d:"17 Dec 2026: EU asset freeze and travel ban; Kremlev owns the Rolf dealership chain and has headed the IBA since 2020."}
  );
  /* ============ ADDENDUM v4 ============ */

  NODES.push(
    {id:"vulcan", name:"Vulcan (critical minerals)", lane:"tech", r:11,
     note:"Critical-minerals startup linked to Donald Trump Jr. ProPublica reported that a top White House aide intervened to secure a $620M Pentagon loan to it; lawmakers demanded answers in June 2026 (Defense One)."},
    {id:"navarro", name:"Peter Navarro", lane:"admin", r:11,
     note:"Senior Counselor to the President. Reported to have intervened to secure the $620M Pentagon loan to Vulcan. Trump Jr.'s spokesperson said he did not speak to Navarro about Vulcan (ProPublica, via Defense One, 4 Jun 2026)."},
    {id:"ballroom", name:"White House ballroom project", lane:"trump", r:12,
     note:"90,000 sq ft ballroom; construction began with demolition of the East Wing. 26 corporate leaders donated and were sent follow-up letters by Sen. Blumenthal in Dec 2026 asking whether the contribution was 'made in exchange for favorable treatment'. The administration has asked the Supreme Court to review the underlying legal dispute (response due 6 Jan 2027)."},
    {id:"bitmain", name:"Bitmain (Beijing)", lane:"tech", r:11,
     note:"Bitcoin mining hardware manufacturer under federal investigation for potential national security risks. American Bitcoin — backed by Trump's sons — bought $314M of its equipment; Warren demanded Commerce records on Bitmain's communications with the Trump family (Mar 2026)."},
    {id:"americanbitcoin", name:"American Bitcoin", lane:"crypto", r:11,
     note:"Bitcoin mining company backed by Donald Trump's sons. Made a $314M equipment purchase from Bitmain, prompting a Warren letter to Commerce Secretary Lutnick."},
    {id:"osc", name:"Office of Special Counsel", lane:"admin", r:10,
     note:"Federal watchdog. Dec 2026: found Bessent, Lutnick and then-DHS Secretary Noem violated the Hatch Act with commentary against Zohran Mamdani during the NY mayoral race. Findings carry no consequences."},
    {id:"mamdani", name:"Zohran Mamdani", lane:"admin", r:10,
     note:"New York mayoral candidate in 2025; the subject of the remarks that led the Office of Special Counsel to find three cabinet officials violated the Hatch Act."},
    {id:"noem", name:"Kristi Noem", lane:"admin", r:10,
     note:"Homeland Security Secretary during the period covered; one of three officials found by the Office of Special Counsel to have violated the Hatch Act."},
    {id:"ed_martin", name:"Ed Martin", lane:"admin", r:10,
     note:"Head of the DOJ Weaponization Working Group and a former US pardon attorney; left the department in Aug 2026 (The Hill). Durbin had sought an ethics investigation, alleging Martin did not recuse from a matter involving a former client."},
    {id:"kupor", name:"Scott Kupor (OPM)", lane:"admin", r:10,
     note:"Director of the Office of Personnel Management. Told Fortune (Apr 2026) he would not 'dismiss' conflict-of-interest risks from his push for a more permeable barrier between the private sector and government."},
    {id:"disclosure", name:"Trump financial disclosure (2025)", lane:"trump", r:13,
     note:"$2.2B, 927 pages — a roadmap for Democratic investigations if they win the House. Around it, a portfolio that made more than 21,000 securities transactions in 2025 (Axios, 3 Jul 2026)."},
    {id:"publiccitizen", name:"Public Citizen", lane:"donors", r:10,
     note:"Watchdog group. Found that in 2025 the administration cancelled 159 federal enforcement actions against 166 companies, more than 30 of which donated to the inauguration or the White House ballroom (via Axios, 25 Mar 2026)."},
    {id:"oilruns", name:"Pre-announcement oil trades", lane:"enablers", r:11,
     note:"Exchange data shows suspicious trading around Trump's market-moving decisions: $580M in oil futures spiked roughly 16 minutes before he announced a pause in strikes on Iranian power plants (Axios, 25 Mar 2026)."}
  );

  LINKS.push(
    /* --- Vulcan / Pentagon loan --- */
    {s:"vulcan", t:"donjr", type:"money", grade:"reported", label:"Startup linked to the president's eldest son (ProPublica via Defense One)"},
    {s:"navarro", t:"vulcan", type:"appoint", grade:"reported", label:"Intervened to secure a $620M Pentagon loan to the startup"},
    {s:"vulcan", t:"chips", type:"money", grade:"reported", label:"$620M Pentagon loan; White House frames it as securing the critical mineral supply chain"},
    {s:"donjr", t:"vulcan", type:"legal", grade:"reported", fault:true, label:"Lawmakers demanded answers on the loan; Trump Jr. spokesperson: does not discuss investees with federal officials"},

    /* --- transparency / disclosure / trading --- */
    {s:"disclosure", t:"trump", type:"money", grade:"documented", label:"$2.2B financial disclosure, 927 pages, covering 2025"},
    {s:"disclosure", t:"oilruns", type:"legal", grade:"reported", label:"Suspicious trades clustered around Trump's market-moving decisions"},
    {s:"oilruns", t:"trump", type:"legal", grade:"reported", fault:true, label:"$580M oil futures spike ~16 min before the Iran strike pause (Axios, 25 Mar 2026)"},
    {s:"publiccitizen", t:"trump", type:"legal", grade:"reported", label:"159 enforcement actions cancelled against 166 companies; 30+ donated to inauguration or ballroom"},
    {s:"publiccitizen", t:"ballroom", type:"money", grade:"reported", label:"Donations from companies spared enforcement action (per Public Citizen)"},

    /* --- ballroom probes --- */
    {s:"blumenthal", t:"ballroom", type:"legal", grade:"reported", label:"Dec 2026: letters to 26 corporate leaders who donated; 'whether the Ballroom contribution was made in exchange for favorable treatment'"},
    {s:"ballroom", t:"trump", type:"money", grade:"documented", label:"90,000 sq ft project begun with the demolition of the East Wing"},

    /* --- Bitmain / American Bitcoin --- */
    {s:"bitmain", t:"lutnick", type:"legal", grade:"reported", label:"Warren letter seeking Commerce documents on Bitmain and the Trump family (Mar 2026)"},
    {s:"bitmain", t:"americanbitcoin", type:"money", grade:"reported", label:"$314M equipment purchase"},
    {s:"americanbitcoin", t:"donjr", type:"money", grade:"reported", label:"Mining company backed by Trump's sons"},
    {s:"americanbitcoin", t:"eric", type:"money", grade:"reported", label:"Mining company backed by Trump's sons"},
    {s:"bitmain", t:"chips", type:"legal", grade:"reported", label:"Under federal investigation for potential national security risks"},

    /* --- Hatch Act --- */
    {s:"osc", t:"bessent", type:"legal", grade:"reported", label:"Hatch Act violation, Dec 2026"},
    {s:"osc", t:"lutnick", type:"legal", grade:"reported", label:"Hatch Act violation, Dec 2026"},
    {s:"osc", t:"noem", type:"legal", grade:"reported", label:"Hatch Act violation, Dec 2026"},
    {s:"bessent", t:"mamdani", type:"legal", grade:"reported", label:"Remarks against Mamdani during the NY mayoral race"},
    {s:"lutnick", t:"mamdani", type:"legal", grade:"reported", label:"Remarks against Mamdani during the NY mayoral race"},
    {s:"noem", t:"mamdani", type:"legal", grade:"reported", label:"Remarks against Mamdani during the NY mayoral race"},

    /* --- DOJ / OPM --- */
    {s:"ed_martin", t:"clemency", type:"legal", grade:"documented", label:"Served as US pardon attorney"},
    {s:"ed_martin", t:"comey", type:"legal", grade:"reported", label:"Head of the DOJ Weaponization Working Group; Durbin sought an ethics probe alleging non-recusal on a former client's matter"},
    {s:"kupor", t:"trump", type:"appoint", grade:"documented", label:"OPM director; pushed a more permeable public–private workforce"},

    /* --- crypto drawdown and the Blumenthal deadline --- */
    {s:"blumenthal", t:"wlf", type:"legal", grade:"reported", label:"Records demanded by 4 Jan 2027"},
    {s:"blumenthal", t:"trumpcoin", type:"legal", grade:"reported", label:"Records demanded by 4 Jan 2027"},
    {s:"trumpcoin", t:"trump", type:"money", grade:"documented", label:"$635M in royalties in 2025; fell from a peak above $70 to ~$0.75 on 8 Dec 2026"},
    {s:"wlf", t:"trump", type:"money", grade:"reported", label:"Family crypto holdings lost nearly $4B in 2026 (CNBC)"}
  );

  SOURCES.push(
    {t:"Axios — Democrats plot subpoena storm over Trump's $2 billion gold rush", u:"https://www.axios.com/2026/07/03/trump-financial-disclosure-democrats-subpoena", d:"3 Jul 2026: the $2.2B disclosure, 927 pages, 21,000+ securities transactions in 2025, and the investigations Democrats plan."},
    {t:"Defense One — lawmakers demand answers on $620M Pentagon loan to firm tied to Trump Jr.", u:"https://www.defenseone.com/policy/2026/06/lawmakers-pentagon-loan-trump-jr/413962/", d:"4 Jun 2026, on ProPublica reporting: Navarro's reported intervention on the Vulcan loan."},
    {t:"Axios — Mysterious trading patterns follow Trump into war", u:"https://www.axios.com/2026/03/25/trump-iran-oil-insider-trading", d:"25 Mar 2026: $580M oil futures spike before the Iran pause; Public Citizen's count of cancelled enforcement actions."},
    {t:"The Hill — Blumenthal follows up with Trump ballroom donors", u:"https://thehill.com/homenews/senate/6279590-blumenthal-probes-trump-ballroom-donations/", d:"14 Dec 2026: letters to 26 corporate leaders; the Supreme Court review."},
    {t:"AP — Watchdog: 3 Trump cabinet members violated the Hatch Act", u:"https://apnews.com/article/trump-hatch-act-bessent-lutnick-noem-5a97a06b91dd80f59a469de8106d7cb6", d:"9 Dec 2026: Office of Special Counsel findings against Bessent, Lutnick and Noem."},
    {t:"Yellow.com — Warren demands answers on Bitmain probe tied to Trump family", u:"https://yellow.com/news/warren-bitmain-probe-trump-family", d:"28 Mar 2026: Warren letter to Lutnick; the $314M American Bitcoin purchase."},
    {t:"CNBC — Trump family's crypto holdings lose nearly $4 billion in 2026", u:"https://www.cnbc.com/2026/12/16/trump-crypto-world-liberty-financial-losses.html", d:"16 Dec 2026: $635M memecoin royalties, the price collapse, and Blumenthal's 4 Jan deadline."},
    {t:"The Hill — Controversial attorney Ed Martin leaving DOJ", u:"https://thehill.com/homenews/administration/6044316-ed-martin-doj-weaponization/", d:"21 Aug 2026: Martin's departure; Durbin's conflict-of-interest letter."},
    {t:"Fortune — OPM director Kupor on private-sector hiring and conflicts", u:"https://fortune.com/2026/04/04/trump-administration-private-sector-federal-jobs-conflicts-of-interest-opm-director-scott-kupor/", d:"4 Apr 2026."},
    {t:"Washington Post — The clearest conflict of interest involving Nvidia is no secret", u:"https://www.washingtonpost.com/opinions/2026/11/24/uncle-sam-shouldnt-be-nvidia-business-partner/", d:"24 Nov 2026 opinion: the revenue-sharing deal as a built-in conflict."}
  );

  /* ============ end ADDENDUM v4 ============ */
  /* optional: update the Kremlev note with the Dec 2026 sanctions */
  NODES.find(n => n.id === "kremlev").note +=
    " Sanctioned by the EU on 17 Dec 2026 (asset freeze and travel ban) over his business interests and Russian government links; owns the Rolf car-dealership chain, taken over by the Russian state in 2023.";

  NODES.find(n => n.id === "lutnick").note +=
    " Dec 2026: Democracy Defenders Fund argues the trusts-for-children divestiture does not separate his interests; Senators Warren and Kennedy pressed him on China chip exports and Cantor's Nvidia exposure at the 17 Dec hearing.";

  /* ============ end ADDENDUM v3 ============ */
  /* ============ end ADDENDUM v2 ============ */
  /* ============ ADDENDUM v5 — CONFLICT-OF-INTEREST LEDGER ============ */
  /* Entries restricted to the file's existing source corpus. Grades:     */
  /* "documented" = on the record (filings, hearings, disclosure data);   */
  /* "reported"   = credibly alleged by named outlets/watchdogs;          */
  /* "alleged"    = single-source or unverified.                          */

  NODES.push(
    {id:"coi_hub", name:"COI ledger (2025–26)", lane:"donors", r:16,
     note:"Summary node: documented and credibly alleged conflicts of interest across the network. a map of positions where public authority and private interest sit in the same hands. Click any connected node for the receipt."},
    {id:"nvidia_coi", name:"State-as-shareholder (Nvidia)", lane:"tech", r:13,
     note:"Washington Post opinion (24 Nov 2026): the 15%/25% China revenue-share makes the government Nvidia's business partner — a built-in conflict, since the official negotiating export licences and the company benefitting from them are now on the same side of the table. Cantor Fitzgerald separately holds ~$1B in Nvidia stock while Commerce runs the export file."},
    {id:"sacks_waivers", name:"Sacks ethics waivers", lane:"tech", r:11,
     note:"The AI and crypto czar reportedly holds two ethics waivers while retaining broad AI and crypto investments — the official authoring AI and crypto policy holds stakes in the assets that policy moves."},
    {id:"envoy_commerce", name:"Envoy's dual hat", lane:"trump", r:13,
     note:"Witkoff: Middle East envoy while co-founding World Liberty Financial with his son — a $2B Emirati placement into the family's own coin, and the UAE chip framework landing about two months after the World Liberty deal. Reported business/diplomatic alliance with Sheikh Tahnoon, whose G42 sits inside both deals."},
    {id:"kushner_coi", name:"Affinity fee stream", lane:"gulf", r:13,
     note:"Senate Finance: at least $112M in fees since 2021 and ~$137M from the PIF alone by Aug 2026, with roughly 99% of Affinity's ~$6.16B AUM foreign and no profits returned as of July. The envoy's family firm is financed by the governments he deals with."},
    {id:"trusts_divest", name:"Divestiture into trusts", lane:"admin", r:12,
     note:"Democracy Defenders Fund (Dec 2026): Lutnick's Cantor stake moved into trusts for his children — the report argues this does not disentangle his interests, and that Commerce authorities were used in ways favouring Cantor and its clients. Lawmakers probing whether AI chip export decisions benefited the family firm."},
    {id:"enforcement_gap", name:"Enforcement-for-donors pattern", lane:"donors", r:13,
     note:"Public Citizen (via Axios, 25 Mar 2026): 159 federal enforcement actions cancelled against 166 companies in 2025; 30+ of those companies donated to the inauguration or the White House ballroom. Correlation is strong."},
    {id:"pre_announce", name:"Pre-announcement trading", lane:"enablers", r:12,
     note:"Exchange data (Axios, 25 Mar 2026): $580M in oil futures spiked roughly 16 minutes before Trump announced the pause in strikes on Iranian power plants. Market movement consistent with advance knowledge."},
    {id:"family_finance_state", name:"Family business vs. state action", lane:"trump", r:14,
     note:"The recurring pattern: Vulcan ($620M Pentagon loan, reportedly after a Navarro intervention), American Bitcoin's $314M Bitmain purchase (under federal security investigation) while Commerce runs the file, Trump Org collecting ~$60M in foreign fees in 2025 while its owner sets Gulf policy, and $TRUMP/World Liberty crypto income while the family shapes crypto regulation."},
    {id:"opacity_moves", name:"Opacity machinery", lane:"enablers", r:12,
     note:"The structural enablers: Treasury's Aug 2026 order to destroy the FinCEN beneficial-ownership registry (The Bulwark); OPM director Kupor telling Fortune he would not 'dismiss' COI risks; the SEC's World Liberty 'matter under inquiry' (Feb 2025) never becoming an investigation; record $239M inaugural fund with no contribution limits."},
    {id:"watchdogs", name:"Watchdogs & oversight", lane:"donors", r:13,
     note:"The counterweights named in this file: Democracy Defenders Fund, Public Citizen, POGO (SEC records), Senate Finance and Senate Banking (Warren, Kennedy, Blumenthal letters), the Office of Special Counsel (Hatch Act findings against Bessent, Lutnick, Noem — no consequences attached), plus LittleSis, Take Care Ledger and The Kushner Report ledgers."},
    {id:"blumenthal", name:"Richard Blumenthal", lane:"admin", r:10,
     note:"US Senator (D-CT). Dec 2026: sent letters to 26 corporate ballroom donors asking whether contributions were 'made in exchange for favorable treatment'; demanded World Liberty Financial and $TRUMP records by 4 Jan 2027."}
  );

  LINKS.push(
    {s:"coi_hub", t:"nvidia_coi", type:"money", grade:"documented", label:"Revenue-share negotiated in person with Huang; WaPo (24 Nov 2026) calls it the clearest built-in conflict"},
    {s:"nvidia_coi", t:"lutnick", type:"money", grade:"reported", label:"Commerce runs chip exports; Cantor holds ~$1B in Nvidia stock (hedged, per the company)"},
    {s:"nvidia_coi", t:"cantor", type:"money", grade:"reported", label:"Same conflict viewed from the firm's side"},
    {s:"coi_hub", t:"sacks_waivers", type:"social", grade:"reported", label:"Waivers while holding AI/crypto assets"},
    {s:"coi_hub", t:"envoy_commerce", type:"money", grade:"reported", label:"Envoy role alongside the family crypto venture"},
    {s:"envoy_commerce", t:"wlf", type:"money", grade:"documented", label:"Co-founder while serving as Middle East envoy"},
    {s:"envoy_commerce", t:"chips", type:"money", grade:"reported", label:"Chip framework ~2 months after the World Liberty deal"},
    {s:"coi_hub", t:"kushner_coi", type:"money", grade:"documented", label:"Senate Finance fee figures; ~99% foreign AUM"},
    {s:"kushner_coi", t:"pif", type:"money", grade:"documented", label:"~$137M in PIF fees by Aug 2026 (Senate Finance estimate)"},
    {s:"kushner_coi", t:"kushner", type:"social", grade:"documented", label:"His firm"},
    {s:"coi_hub", t:"trusts_divest", type:"money", grade:"reported", label:"DDF report: trusts-for-children 'does not truly separate his interests'"},
    {s:"trusts_divest", t:"lutnick", type:"legal", grade:"reported", label:"Subject of the Dec 2026 report and Senate scrutiny"},
    {s:"coi_hub", t:"enforcement_gap", type:"legal", grade:"reported", label:"159 cancelled enforcement actions; 30+ donors among the companies"},
    {s:"enforcement_gap", t:"inaugural", type:"money", grade:"reported", label:"Donor overlap in Public Citizen's count"},
    {s:"enforcement_gap", t:"ballroom", type:"money", grade:"reported", label:"Ballroom donors among companies spared enforcement"},
    {s:"coi_hub", t:"pre_announce", type:"money", grade:"reported", label:"$580M oil futures ~16 min before the Iran strike pause"},
    {s:"pre_announce", t:"oilruns", type:"money", grade:"reported", label:"Same episode, exchange-data view"},
    {s:"coi_hub", t:"family_finance_state", type:"money", grade:"reported", label:"Vulcan, Bitmain/American Bitcoin, Trump Org Gulf fees, crypto income"},
    {s:"family_finance_state", t:"vulcan", type:"money", grade:"reported", label:"$620M Pentagon loan; reported Navarro intervention"},
    {s:"family_finance_state", t:"bitmain", type:"money", grade:"reported", label:"$314M purchase by a Trump-sons-backed firm; federal security probe"},
    {s:"family_finance_state", t:"trumporg", type:"money", grade:"documented", label:"~$60M foreign fees in 2025, $38M from Gulf developers"},
    {s:"family_finance_state", t:"disclosure", type:"money", grade:"documented", label:"$2.2B / 927-page disclosure; 21,000+ securities transactions in 2025"},
    {s:"coi_hub", t:"opacity_moves", type:"legal", grade:"reported", label:"Registry destruction, Kupor's 'permeable barrier', the SEC inquiry that stayed an inquiry"},
    {s:"opacity_moves", t:"cta_registry", type:"legal", grade:"reported", label:"FinCEN registry slated for destruction (Aug 2026)"},
    {s:"opacity_moves", t:"kupor", type:"social", grade:"documented", label:"OPM director on not 'dismissing' conflict risks"},
    {s:"opacity_moves", t:"sec_wlf", type:"legal", grade:"reported", label:"Matter under inquiry, Feb 2025; never became an investigation"},
    {s:"coi_hub", t:"watchdogs", type:"social", grade:"documented", label:"The oversight layer: DDF, Public Citizen, POGO, OSC, Senate committees"},
    {s:"watchdogs", t:"demdefend", type:"social", grade:"documented", label:"DDF's Lutnick report"},
    {s:"watchdogs", t:"publiccitizen", type:"social", grade:"documented", label:"Enforcement-cancellation count"},
    {s:"watchdogs", t:"osc", type:"social", grade:"documented", label:"Hatch Act findings, Dec 2026 — no consequences attached"},
    {s:"watchdogs", t:"warren", type:"legal", grade:"documented", label:"Senate Banking questioning, 17 Dec 2026"},
    {s:"watchdogs", t:"blumenthal", type:"legal", grade:"reported", label:"Ballroom-donor letters; World Liberty records deadline 4 Jan 2027"}
  );
  /* ============ end ADDENDUM v5 ============ */

  /* ============ ADDENDUM v6 — NETWORK EXPANSION ============ */
  /* Six new lanes: courts, lobbying, think tanks, international, energy, */
  /* faith. Documented = on the public record; reported = credibly        */
  /* alleged by named outlets; alleged = single-source / unverified.      */

  LANES.courts    = {label:"COURTS / LAW",        color:"#f97316", ax:0.24, ay:0.14};
  LANES.kstreet   = {label:"LOBBYING / K STREET", color:"#38bdf8", ax:0.10, ay:0.05};
  LANES.thinktank = {label:"THINK TANKS / IDEAS", color:"#a78bfa", ax:0.28, ay:0.66};
  LANES.intl      = {label:"WORLD LEADERS",       color:"#4ade80", ax:0.50, ay:0.10};
  LANES.energy    = {label:"ENERGY / CLIMATE",    color:"#facc15", ax:0.92, ay:0.62};
  LANES.faith     = {label:"FAITH / RIGHT ORG",   color:"#fb7185", ax:0.02, ay:0.42};

  NODES.push(
    /* --- COURTS / LAW --- */
    {id:"scotus", name:"Supreme Court", lane:"courts", r:15,
     note:"Three justices appointed in the first term (Gorsuch, Kavanaugh, Barrett — documented). Now holds the ballroom dispute (administration request; response due 6 Jan 2027), the tariff authority case and the birthright-citizenship question from the second term."},
    {id:"thomas", name:"Clarence Thomas", lane:"courts", r:13,
     note:"Associate justice. ProPublica (2023, updated 2024) documented decades of undisclosed luxury travel and hospitality funded by Harlan Crow, plus Crow's purchase of Thomas family property. Arguably the most consequential ethics story on the Court."},
    {id:"crow", name:"Harlan Crow", lane:"courts", r:12,
     note:"Dallas Republican megadonor and collector. Travel, tuition and resort hospitality to Thomas (ProPublica); purchased the justice's family home. A long-time Federalist Society ecosystem contributor — the same network Leonard Leo channels."},
    {id:"alito", name:"Samuel Alito", lane:"courts", r:11,
     note:"Associate justice. 2024 flag controversies at two homes (NYT, documented reporting); carried an undisclosed 2008 Alaska trip with a hedge-fund billionaire whose cases reached the Court (ProPublica)."},
    {id:"cannon", name:"Aileen Cannon", lane:"courts", r:11,
     note:"Trump-appointee district judge in Florida. Dismissed the classified-documents case against Trump in July 2024 on appointment grounds (documented); later considered for attorney general and other posts before Bove and Blanche were chosen."},
    {id:"nyfraud", name:"NY civil fraud judgment", lane:"courts", r:11,
     note:"Letitia James' civil fraud suit against Trump, the Trump Organization and executives; Judge Engoron's February 2024 judgment of roughly $454M with business restrictions in New York, on appeal (documented record)."},
    {id:"james", name:"Letitia James", lane:"courts", r:11,
     note:"New York attorney general who brought the civil fraud case; a repeated Trump investigation and legal target since (reported)."},
    {id:"bragg", name:"Alvin Bragg", lane:"courts", r:11,
     note:"Manhattan DA; secured 34 felony counts against Trump in the hush-money case, May 2024 — a felony conviction on the record, sentenced to an unconditional discharge."},
    {id:"merchan", name:"Juan Merchan", lane:"courts", r:10,
     note:"Judge in the hush-money trial; imposed the unconditional discharge in January 2025."},
    {id:"smith", name:"Jack Smith", lane:"courts", r:11,
     note:"Special counsel on the classified-documents and election-obstruction cases; both ended after the 2024 election under DOJ policy against prosecuting a sitting president (documented). His final report is a public blueprint of the conduct alleged."},
    {id:"fedsoceco", name:"Federalist Society network", lane:"courts", r:12,
     note:"The judicial-appointment pipeline Leonard Leo ran for decades; supplied the three first-term justices and hundreds of lower-court judges (documented). Leo's Marble Freedom Trust holds a reported $1.6B to extend it."},

    /* --- LOBBYING / K STREET --- */
    {id:"ballard", name:"Ballard Partners", lane:"kstreet", r:12,
     note:"Brian Ballard's Florida-rooted lobbying firm, the archetypal access shop of the second term; its clients include foreign governments and companies seeking tariff and export relief (documented client lists)."},
    {id:"bgr", name:"BGR Group", lane:"kstreet", r:11,
     note:"Established bipartisan lobbying firm that re-tooled for the Trump era; among firms registering foreign sovereign clients (documented FARA registrations)."},
    {id:"mercury", name:"Mercury Public Affairs", lane:"kstreet", r:11,
     note:"Strategic-intelligence and lobby firm with a record of FARA filings for foreign principals, historically including Saudi and Ukrainian-linked work (documented)."},
    {id:"podestagroup", name:"Podesta Group legacy", lane:"kstreet", r:10,
     note:"The cautionary tale of K Street: collapsed in 2018 amid the Mueller probe and Manafort's FARA violations (documented) — the precedent that governs how firms now paper foreign work."},
    {id:"qorvis", name:"Qorvis / Saudi PR complex", lane:"kstreet", r:11,
     note:"Long-running US public-relations operation for the Saudi kingdom, registered under FARA (documented). The template for Gulf influence spending now flowing through sovereign funds and crypto deals instead."},
    {id:"fara", name:"FARA enforcement", lane:"kstreet", r:12,
     note:"Foreign Agents Registration Act — the disclosure regime for foreign influence. Second-term DOJ deprioritised criminal FARA enforcement (reported), shifting accountability to civil fines and journalism."},
    {id:"revolvingdoor", name:"The revolving door", lane:"kstreet", r:13,
     note:"The mechanism itself: officials cycling between agencies, law firms, brokerages and lobbying shops; the 'permeable barrier' Kupor champions at OPM is its institutional expression. Industry and agency become one career."},
    {id:"aipac", name:"AIPAC / pro-Israel PACs", lane:"kstreet", r:13,
     note:"The American Israel Public Affairs Committee and allied super PACs, among the biggest spenders in congressional races of both parties (documented FEC totals); shapes US policy consensus on Israel and Gaza across administrations."},

    /* --- THINK TANKS / IDEAS --- */
    {id:"claremont", name:"Claremont Institute", lane:"thinktank", r:12,
     note:"Right-wing institute behind the 'anti-regime' constitutionalism and the 2020 'Flight 93' framing; publishes Yarvin-adjacent thinkers and staffs the administrative-state-skeptical wing (documented publications)."},
    {id:"anton", name:"Michael Anton", lane:"thinktank", r:11,
     note:"Claremont fellow turned White House official ('Flight 93 Election', 2016); a senior State Department figure in both terms and a voice for executive supremacy arguments (documented career)."},
    {id:"hillsdale", name:"Hillsdale College", lane:"thinktank", r:11,
     note:"Michigan college with deep ties to the movement; produced the 1776 Commission report and trains federal appointees through its DC programs (documented)."},
    {id:"manhattaninst", name:"Manhattan Institute", lane:"thinktank", r:12,
     note:"Chris Rufo's institutional home — the origin point of the anti-DEI, curriculum-war playbook that became executive orders and agency directives in 2025 (documented authorship)."},
    {id:"rufo", name:"Christopher Rufo", lane:"thinktank", r:12,
     note:"The activist-strategist behind the critical-race-theory and DEI panics; explicit that the goal was converting grievance into presidential policy (documented writings and EOs)."},
    {id:"aeihudson", name:"AEI / Hudson Institute", lane:"thinktank", r:11,
     note:"Foreign-policy hawk and regulatory-skeptic talent pools feeding second-term staffing; the old right's bench, now fused with the newer neoreactionary lanes."},
    {id:"esther", name:"Project Esther (Heritage)", lane:"thinktank", r:11,
     note:"Heritage's 2024 antisemitism playbook, reported as targeting civil-society and Palestine-solidarity groups through deportation, defunding and anti-terror law (reported by ProPublica/Guardian); the domestic companion to the EU DSA pressure."},

    /* --- WORLD LEADERS --- */
    {id:"meloni", name:"Giorgia Meloni", lane:"intl", r:12,
     note:"Italian PM, the most consistently friendly European leader in the second term; repeatedly feted at Mar-a-Lago and the inauguration (documented)."},
    {id:"merz", name:"Friedrich Merz", lane:"intl", r:11,
     note:"German chancellor from 2025; navigated US tariff pressure and Ukraine policy divergence while courting the administration on defence spending (documented meetings)."},
    {id:"starmer", name:"Keir Starmer", lane:"intl", r:11,
     note:"UK PM; delivered the unprecedented second state visit of September 2025 even as Trump-organisation ties and the Epstein files shadowed it (documented)."},
    {id:"modi", name:"Narendra Modi", lane:"intl", r:12,
     note:"Indian PM; the 'Howdy Modi' partnership survived new tariff shocks in 2025–26 while the administration courted Indian tech and diaspora donors (documented)."},
    {id:"xi", name:"Xi Jinping", lane:"intl", r:13,
     note:"Chinese leader; the tariff war, rare-earth export controls and the Nvidia revenue-share are the economic front of the rivalry (documented); the TikTok and chip deals are its negotiated truces."},

    /* --- ENERGY / CLIMATE --- */
    {id:"doe_wright", name:"Chris Wright (Energy)", lane:"energy", r:11,
     note:" fracking executive turned Energy Secretary; the fossil industry's own man in the cabinet (documented confirmation)."},
    {id:"epa_zeldin", name:"Lee Zeldin (EPA)", lane:"energy", r:11,
     note:"EPA administrator running the 'largest deregulatory action in history' — rolling back emissions rules, endangerment finding and enforcement (documented agency announcements)."},
    {id:"bigoil", name:"Big Oil $1M club", lane:"energy", r:12,
     note:"Chevron, Exxon, Occidental and oilfield services chiefs each gave about $1M to the 2025 inauguration (documented FEC filings); followed by expanded drilling leases and permitting rollbacks."},
    {id:"anwr", name:"Drilling expansion (ANWR etc.)", lane:"energy", r:11,
     note:"Re-opened Arctic refuge leases, expanded Gulf and Alaska sales, and emergency permitting declarations in 2025 (documented executive actions)."},
    {id:"grid_ai", name:"AI power hunger", lane:"energy", r:13,
     note:"Data-centre electricity demand is now energy policy's driving force — gas, coal and nuclear restarts justified for AI buildout; Sajwani's $20B and Stargate's gigawatts sit here (documented announcements)."},

    /* --- FAITH / RIGHT ECOSYSTEM --- */
    {id:"opusdei", name:"Opus Dei (DC center)", lane:"faith", r:11,
     note:"The DC center reportedly providing spiritual direction to Heritage's Kevin Roberts (reported) — the personal-devotional layer beneath the policy machine."},
    {id:"nrb", name:"National Religious Broadcasters", lane:"faith", r:11,
     note:"Evangelical broadcaster network aligned with the administration; mobilises congregational media for agenda items (documented endorsements)."},
    {id:"televangelists", name:"Prosperity-television bloc", lane:"faith", r:11,
     note:"Televangelist bloc whose blessing and broadcast reach have been traded for policy favors and access since 2016 (documented interactions)."},
    {id:"jonathan_cahn", name:"Charismatic-prophecy circuit", lane:"faith", r:10,
     note:"The prophecy-industrial complex around Trump-as-cyrus framing; the mythic glue of the movement (documented cultural reporting)."}
  );

  LINKS.push(
    /* --- courts wiring --- */
    {s:"trump", t:"scotus", type:"appoint", grade:"documented", label:"Three first-term justices; second-term cases before the Court"},
    {s:"scotus", t:"ballroom", type:"legal", grade:"documented", label:"Supreme Court review sought; response due 6 Jan 2027"},
    {s:"thomas", t:"crow", type:"money", grade:"reported", label:"Decades of undisclosed travel, hospitality and the family-property sale (ProPublica)"},
    {s:"thomas", t:"fedsoceco", type:"social", grade:"documented", label:"Long-standing ties to the Federalist Society world"},
    {s:"crow", t:"inaugural", type:"money", grade:"reported", label:"Crow has been a major GOP donor; inaugural-cycle contributions on the record"},
    {s:"alito", t:"scotus", type:"appoint", grade:"documented", label:"Associate justice"},
    {s:"thomas", t:"scotus", type:"appoint", grade:"documented", label:"Associate justice since 1991"},
    {s:"cannon", t:"smith", type:"legal", grade:"documented", label:"Dismissed the classified-documents case, July 2024"},
    {s:"smith", t:"trump", type:"legal", grade:"documented", label:"Two indictments; dropped after the 2024 election under DOJ policy"},
    {s:"nyfraud", t:"james", type:"legal", grade:"documented", label:"Her civil fraud suit"},
    {s:"nyfraud", t:"trump", type:"legal", grade:"documented", label:"~$454M judgment with business restrictions; on appeal"},
    {s:"bragg", t:"trump", type:"legal", grade:"documented", label:"34 felony counts, hush-money case; unconditional discharge Jan 2025"},
    {s:"merchan", t:"bragg", type:"legal", grade:"documented", label:"Presided over the trial"},
    {s:"fedsoceco", t:"leo", type:"appoint", grade:"documented", label:"Leo's network; the judicial pipeline"},
    {s:"fedsoceco", t:"scotus", type:"appoint", grade:"documented", label:"Supplied the three first-term justices and hundreds of judges"},

    /* --- K street wiring --- */
    {s:"ballard", t:"trump", type:"social", grade:"documented", label:"Top Trump-era access lobbyist; clients include foreign governments"},
    {s:"qorvis", t:"mbs", type:"money", grade:"documented", label:"Long-running Saudi PR contract (FARA-registered)"},
    {s:"fara", t:"qorvis", type:"legal", grade:"documented", label:"The disclosure regime that governs the work"},
    {s:"fara", t:"mercury", type:"legal", grade:"documented", label:"FARA filings on the record"},
    {s:"podestagroup", t:"fara", type:"legal", grade:"documented", label:"The 2018 collapse that reset K Street's foreign-practice norms"},
    {s:"revolvingdoor", t:"kupor", type:"social", grade:"documented", label:"OPM's 'permeable barrier' as its institutional expression"},
    {s:"revolvingdoor", t:"bgr", type:"social", grade:"documented", label:"Firms re-tooled around returning officials"},
    {s:"revolvingdoor", t:"lutnick", type:"social", grade:"documented", label:"Finance-executive-turned-commerce-secretary archetype"},
    {s:"aipac", t:"trump", type:"money", grade:"documented", label:"Consistent administration-aligned policy environment on Israel/Gaza"},
    {s:"aipac", t:"netanyahu", type:"social", grade:"documented", label:"Bipartisan alignment with successive Israeli governments"},

    /* --- think tank wiring --- */
    {s:"claremont", t:"anton", type:"social", grade:"documented", label:"His institutional home; 'Flight 93' author"},
    {s:"anton", t:"trump", type:"appoint", grade:"documented", label:"Senior State Department official in both terms"},
    {s:"hillsdale", t:"roberts", type:"doctrine", grade:"documented", label:"1776 Commission lineage; appointee training"},
    {s:"manhattaninst", t:"rufo", type:"social", grade:"documented", label:"His institutional base"},
    {s:"rufo", t:"trump", type:"doctrine", grade:"documented", label:"Anti-DEI EO playbook traced to his strategy (documented authorship)"},
    {s:"esther", t:"heritage", type:"doctrine", grade:"reported", label:"Heritage's domestic civil-society playbook (ProPublica/Guardian reporting)"},
    {s:"esther", t:"dsa_pressure", type:"doctrine", grade:"reported", label:"Companion pressure on civil society abroad and at home"},
    {s:"aeihudson", t:"rockbridge", type:"social", grade:"reported", label:"Overlapping benches of second-term staffing"},

    /* --- world-leader wiring --- */
    {s:"meloni", t:"trump", type:"social", grade:"documented", label:"Allied leader; repeated Mar-a-Lago and inauguration appearances"},
    {s:"merz", t:"trump", type:"social", grade:"documented", label:"Tariff and Ukraine navigation; defence-spending diplomacy"},
    {s:"starmer", t:"trump", type:"social", grade:"documented", label:"September 2025 second state visit"},
    {s:"starmer", t:"blair", type:"social", grade:"documented", label:"Labour predecessors and successors circle the same Board of Peace"},
    {s:"modi", t:"trump", type:"social", grade:"documented", label:"Partnership despite tariff shocks; diaspora-donor politics"},
    {s:"xi", t:"trump", type:"money", grade:"documented", label:"Tariff war, rare-earth controls, chip truces — the negotiated rivalry"},
    {s:"xi", t:"chips", type:"money", grade:"documented", label:"Export-control battleground; the revenue-share deals"},

    /* --- energy wiring --- */
    {s:"doe_wright", t:"trump", type:"appoint", grade:"documented", label:"Energy Secretary"},
    {s:"epa_zeldin", t:"trump", type:"appoint", grade:"documented", label:"EPA administrator"},
    {s:"epa_zeldin", t:"anwr", type:"legal", grade:"documented", label:"Rollbacks enabling drilling expansion"},
    {s:"bigoil", t:"inaugural", type:"money", grade:"documented", label:"~$1M each; followed by lease expansions"},
    {s:"bigoil", t:"anwr", type:"money", grade:"documented", label:"Expanded leases and permitting"},
    {s:"grid_ai", t:"stargate", type:"money", grade:"documented", label:"Data-centre power demand driving energy policy"},
    {s:"grid_ai", t:"doe_wright", type:"legal", grade:"documented", label:"Gas, coal and nuclear restarts justified for AI buildout"},
    {s:"grid_ai", t:"sajwani", type:"money", grade:"reported", label:"His $20B US data-centre pledge sits on this demand curve"},

    /* --- faith wiring --- */
    {s:"opusdei", t:"roberts", type:"social", grade:"reported", label:"Reported spiritual direction of the Heritage president"},
    {s:"nrb", t:"trump", type:"social", grade:"documented", label:"Broadcast-ecosystem alignment"},
    {s:"televangelists", t:"trump", type:"social", grade:"documented", label:"Access traded for blessing; the long 2016 bargain"},
    {s:"jonathan_cahn", t:"trump", type:"social", grade:"documented", label:"Cyrus-anointing mythology; cultural glue"}
  );
  /* ============ end ADDENDUM v6 ============ */

  /* ============ ADDENDUM v7 — ANTI-DEMOCRATIC MECHANISMS ============ */
  /* For tracking erosion: each node is a mechanism, not a person —      */
  /* who operates it, who it protects, who it targets. Grades as before. */

  LANES.erode = {label:"DEMOCRATIC EROSION", color:"#dc2626", ax:0.18, ay:0.90};
  LANES.press = {label:"PRESS / SPEECH",      color:"#fbbf24", ax:0.32, ay:0.30};
  LANES.elect = {label:"ELECTION MACHINERY",  color:"#60a5fa", ax:0.46, ay:0.20};

  NODES.push(
    /* --- EROSION CORE --- */
    {id:"unitary", name:"Unitary-executive doctrine", lane:"erode", r:15,
     note:"The legal theory underneath everything: all executive power belongs to the president, insulated from Congress and courts. An inherited ideological project (Federalist Society lineage) now operationalised — impoundment, Schedule F, independent-agency takeover arguments (documented OLC litigation positions)."},
    {id:"schedulef", name:"Schedule F / civil-service purge", lane:"erode", r:14,
     note:"Reclassification of career civil servants into at-will political control. First-term executive order, revoked by Biden, reinstated day-one 2025 with OPM implementation (documented). Converts the neutral bureaucracy into a loyalty-filtered instrument; Heritage's 20k-person ready list is its hiring queue."},
    {id:"loyaltylists", name:"Loyalty screening", lane:"erode", r:12,
     note:"Personnel vetting shifted to political reliability — social-media scrubbing, questionnaire on the 2020 election, project-2025-derived ideological tests (documented reporting). Project 2025's personnel database is the supply side."},
    {id:"impound", name:"Impoundment / spending seizure", lane:"erode", r:13,
     note:"OMB withholding of congressionally appropriated funds — foreign aid, NPR, green-energy programmes — testing whether Congress's power of the purse survives (documented OMB actions, litigation ongoing)."},
    {id:"igpurge", name:"Inspector-general purge", lane:"erode", r:12,
     note:"Mass removal of inspectors general without the 30-day congressional notice the statute requires (documented, Jan-Feb 2025). Oversight gutted before the spending decisions it would watch landed."},
    {id:"foia_wall", name:"FOIA / transparency rollback", lane:"erode", r:11,
     note:"Slowed or refused releases, agency FOIA offices hollowed, and the FinCEN registry destruction (The Bulwark, Aug 2026) as the emblem — opacity as deliberate policy architecture."},

    /* --- POLITICISED JUSTICE --- */
    {id:"doj_politicised", name:"DOJ as political weapon", lane:"erode", r:16,
     note:"The umbrella: prosecutions of Comey (April 2026, second indictment), Letitia James, John Bolton; the Weaponization Working Group; pardon-attorney office repurposed; career prosecutors resigning rather than sign. Each element documented; the pattern is the story."},
    {id:"weaponization", name:"Weaponization WG", lane:"erode", r:11,
     note:"Ed Martin's DOJ unit targeting 'weaponisation' of government against conservatives — in practice prosecuting the investigators (Durbin's non-recusal complaint; Martin departed Aug 2026)."},
    {id:"retribution", name:"Retribution list", lane:"erode", r:13,
     note:"Trump's stated 2024-26 posture: 'I am your retribution' — announced enemies targeted for investigation, tax audit, security clearance revocation and public harassment (documented statements, subsequent indictments)."},
    {id:"pardon_as_tool", name:"Pardon as patronage", lane:"erode", r:13,
     note:"Clemency flows toward allies, donors, and crypto figures (CZ, Hernández via Stone's delivery, Santos, Cuellar) while Jan 6 convicts get mass clemency — the pardon power converted from mercy into factional currency (documented grants)."},
    {id:"bondi_depol", name:"Bondi/Blanche DOJ era", lane:"erode", r:12,
     note:"AG succession as consolidation: Bondi's DOJ policed the Epstein-file disclosure crisis — the summer 2025 firestorm over withheld releases forced the first tranche of file releases and stayed a live fracture through 2026 (reported). Blanche's confirmation stalled over the IRS-settlement until written rollback of the $1.8B ally-compensation fund (documented hearing record)."},

    /* --- PRESS / SPEECH --- */
    {id:"presshostile", name:"Press access warfare", lane:"press", r:14,
     note:"AP exclusion from the pool over the 'Gulf of America' style ruling (Feb 2025, documented), favoured-status for friendly outlets, White House briefing-room reshuffle, pool control asserted by the administration rather than the Correspondents' Association."},
    {id:"defamation_suits", name:"SLAPP / defamation suits", lane:"press", r:12,
     note:"Trump's suits against CBS/60 Minutes, Bob Woodward, Pulitzer Board, Des Moines Register and others — litigation as cost-imposition on unfriendly media (documented filings); FCC leverage runs in parallel."},
    {id:"fcc_carr", name:"FCC as censor (Carr)", lane:"press", r:13,
     note:"Brendan Carr's FCC: CBS merger leverage, ABC suspension threats, NPR/PBS funding push, open letters to broadcasters echoing the president's complaints (documented actions). A regulator doing the silencing directly."},
    {id:"licensing_threat", name:"Licence-review pressure", lane:"press", r:11,
     note:"Explicit suggestions that network licences be revisited over coverage — an unmistakable chill on national broadcasters (documented statements)."},
    {id:"universities", name:"University compliance deals", lane:"press", r:13,
     note:"Federal pressure on universities — funding freezes tied to speech codes, DEI purges, Columbia's settlement as the template (documented 2025 agreements). Speech policy by fiscal coercion."},
    {id:"immig_speech", name:"Speech-based deportation", lane:"press", r:12,
     note:"Green-card holders and visa students targeted for pro-Palestinian or critical speech — Khalil's detention as the case that made the doctrine legible (documented proceedings, 2025)."},

    /* --- ELECTION MACHINERY --- */
    {id:"election_sub", name:"2020 subversion record", lane:"elect", r:15,
     note:"The documented baseline: fake elector schemes in seven states, pressure on state officials (Raffensperger call), the Jan 6 pipe-bomb-to-Capitol sequence, Eastman and Powell memos. Indictments were filed; the federal ones were dropped post-election under policy."},
    {id:"j6_rehab", name:"Jan 6 rehabilitation", lane:"elect", r:13,
     note:"Day-one clemency for ~1,500 defendants including assault convictions; a memorial honouring them in the Capitol complex; participants hired into government (documented actions). The inversion: the insurrection reframed as political prisoner martyrdom."},
    {id:"election_admin", name:"Election administration attack", lane:"elect", r:13,
     note:"Savage pressure on county canvassers, a sweeping 2025 executive order demanding proof-of-citizenship and taking control of election dates (struck down in federal court — documented), continued legislation to fund sympathetic litigation."},
    {id:"votersuppress", name:"Suppression toolkit", lane:"elect", r:12,
     note:"Purges, provisional-ballot traps, absentee limits, felony-disenfranchisement expansions in aligned states (documented legislative record). The quieter twin of the loud 2020 fight."},
    {id:"redistrict", name:"Mid-decade redistricting", lane:"elect", r:12,
     note:"Texas's mid-cycle gerrymander (2025) responding directly to the president; Missouri, Ohio, Indiana follow-ups (documented). House control engineered map-by-map between elections."},
    {id:"electiondenier_app", name:"Election-denier appointments", lane:"elect", r:11,
     note:"2020-deniers placed at DOJ Civil Rights Division, election-security posts and state liaisons (documented confirmations) — the machinery steered by people who claimed it was broken."},

    /* --- DOMESTIC MILITARISED POWER --- */
    {id:"domesticdeploy", name:"Domestic troop deployment", lane:"erode", r:14,
     note:"National Guard and Marines deployed to LA protests (June 2025) and Washington DC (Aug 2025) over governors' objections; Posse Comitatus tested in court (documented deployments and injunctions)."},
    {id:"ice_expansion", name:"ICE expansion regime", lane:"erode", r:15,
     note:"Enforcement budget larger than most militaries' after the reconciliation bill (documented); quotas driving collateral arrests, mask-wearing agents, detention facilities run by GEO/CoreCivic (documented contracting). A para-military interior service in build-out."},
    {id:"thirdcountry", name:"Third-country deportations", lane:"erode", r:12,
     note:"Removal of migrants to countries other than their own — Cotel Island, South Sudan, Eswatini deals (documented, 2025) — due process stripped by design."},
    {id:"aliendaily", name:"Alien Enemies Act invocation", lane:"erode", r:12,
     note:"Wartime statute used against Venezuelan suspected gang members without individualised process (documented, 2025); SCOTUS intervention partial. The legal infrastructure for mass deprivation without trial."},
    {id:"militarised_parades", name:"Military spectacle", lane:"erode", r:10,
     note:"June 2025 Army 250th parade coinciding with Trump's birthday; UFC on the South Lawn; flyovers for political rallies — the aesthetic merge of the armed forces and the party (documented events)."},
    {id:"epstein_files", name:"Epstein files fight", lane:"erode", r:13,
     note:"The 2025–26 disclosure battle: Bondi's DOJ withheld then drip-released DOJ/House-Oversight material; transparency pressure forced successive tranches while loyalist fractures grew over it (reported). Runs parallel to the documented court-record lane already in the map — the file fight as a stress test of the regime's own coalition."}
  );

  LINKS.push(
    /* erosion core */
    {s:"unitary", t:"heritage", type:"doctrine", grade:"documented", label:"Heritage's intellectual scaffolding for the theory"},
    {s:"unitary", t:"schedulef", type:"doctrine", grade:"documented", label:"Theory made operational through Schedule F"},
    {s:"unitary", t:"impound", type:"legal", grade:"documented", label:"Impoundment as its fiscal expression"},
    {s:"schedulef", t:"loyaltylists", type:"social", grade:"documented", label:"Purge paired with loyalty filtering"},
    {s:"loyaltylists", t:"rockbridge", type:"social", grade:"reported", label:"Government-in-waiting feeds the hires"},
    {s:"schedulef", t:"kupor", type:"social", grade:"documented", label:"OPM director implementing the 'permeable barrier'"},
    {s:"impound", t:"scotus", type:"legal", grade:"documented", label:"Litigation reaches the Court"},
    {s:"igpurge", t:"foia_wall", type:"legal", grade:"documented", label:"Oversight and transparency rolled back together"},
    {s:"foia_wall", t:"cta_registry", type:"legal", grade:"documented", label:"Registry destruction as transparency emblem"},

    /* politicised justice */
    {s:"doj_politicised", t:"blanche", type:"appoint", grade:"documented", label:"AG steering the politicised machinery"},
    {s:"doj_politicised", t:"comey", type:"legal", grade:"documented", label:"April 2026 indictment"},
    {s:"doj_politicised", t:"james", type:"legal", grade:"reported", label:"Federal investigation of the NY AG"},
    {s:"doj_politicised", t:"retribution", type:"legal", grade:"documented", label:"Executing the stated revenge programme"},
    {s:"doj_politicised", t:"weaponization", type:"appoint", grade:"documented", label:"Ed Martin's unit as its forward arm"},
    {s:"pardon_as_tool", t:"cz", type:"legal", grade:"documented", label:"Crypto-figure clemency"},
    {s:"pardon_as_tool", t:"santos", type:"legal", grade:"documented", label:"Commutation after three months"},
    {s:"pardon_as_tool", t:"cuellar", type:"legal", grade:"documented", label:"Pre-trial pardon of a sitting congressman"},
    {s:"pardon_as_tool", t:"jan6", type:"legal", grade:"documented", label:"Mass clemency for the insurrection"},
    {s:"bondi_depol", t:"blanche", type:"appoint", grade:"documented", label:"Succession negotiated over the IRS fund"},
    {s:"bondi_depol", t:"epstein_files", type:"legal", grade:"reported", label:"DOJ policed the disclosure crisis"},

    /* press / speech */
    {s:"presshostile", t:"fcc_carr", type:"legal", grade:"documented", label:"FCC runs the licensing and merger side"},
    {s:"fcc_carr", t:"defamation_suits", type:"legal", grade:"documented", label:"Regulator and litigation as complementary pressures"},
    {s:"fcc_carr", t:"licensing_threat", type:"legal", grade:"documented", label:"Explicit licence-review rhetoric"},
    {s:"universities", t:"immig_speech", type:"legal", grade:"documented", label:"Fiscal coercion extends to speech-based removal"},
    {s:"college_board_gifts", t:"universities", type:"legal", grade:"documented", label:"Brown, Penn and Harvard agreements restored funding with oversight and speech concessions"},
    {s:"presshostile", t:"maga_media", type:"social", grade:"documented", label:"Favoured pipeline rewards loyal media"},

    /* election machinery */
    {s:"election_sub", t:"j6_rehab", type:"social", grade:"documented", label:"Subversion record → inversion and rehabilitation"},
    {s:"j6_rehab", t:"jan6", type:"legal", grade:"documented", label:"Clemency and memorial"},
    {s:"election_admin", t:"scotus", type:"legal", grade:"reported", label:"Executive-order overreach litigated upward"},
    {s:"electiondenier_app", t:"election_sub", type:"appoint", grade:"documented", label:"Deniers staff the machinery they contested"},
    {s:"redistrict", t:"election_admin", type:"legal", grade:"documented", label:"Maps and machinery manipulated together"},

    /* domestic power */
    {s:"domesticdeploy", t:"scotus", type:"legal", grade:"reported", label:"Posse Comitatus disputes reach the courts"},
    {s:"ice_expansion", t:"thirdcountry", type:"legal", grade:"documented", label:"Expansion enables third-country removal"},
    {s:"ice_expansion", t:"aliendaily", type:"legal", grade:"documented", label:"Wartime statute as process-stripping tool"},
    {s:"militarised_parades", t:"domesticdeploy", type:"social", grade:"documented", label:"Spectacle and deployment share the same instinct"},
    {s:"militarised_parades", t:"ufc_whitehouse", type:"event", grade:"documented", label:"Party and military aesthetics merged"},

    /* cross-links to existing lanes */
    {s:"unitary", t:"pcast", type:"doctrine", grade:"reported", label:"Advisory bodies reshaped to serve the theory"},
    {s:"doj_politicised", t:"ed_martin", type:"appoint", grade:"documented", label:"Martin's WG and pardon-attorney roles"},
    {s:"doj_politicised", t:"disclosure", type:"money", grade:"reported", label:"Disclosure data drives the reprisal targets"},
    {s:"universities", t:"dsa_pressure", type:"legal", grade:"reported", label:"Domestic and EU pressure campaigns mirror each other"},
    {s:"election_sub", t:"trump", type:"legal", grade:"documented", label:"The central documented conduct"},
    {s:"ice_expansion", t:"noem", type:"appoint", grade:"documented", label:"DHS leads the enforcement build-out"}
  );
  /* ============ end ADDENDUM v7 ============ */

  /* ============ ADDENDUM v8 — PERSONNEL & APPARATUS ============ */
  /* The names: who actually operates the mechanisms from v7.             */
  /* Grades: documented (public record), reported (credible allegation),  */
  /* alleged (single source).                                             */

  LANES.personnel = {label:"LOYALIST OPERATIVES", color:"#ef4444", ax:0.62, ay:0.56};
  LANES.paramil   = {label:"SURVEILLANCE / PARA-MIL", color:"#8b5cf6", ax:0.86, ay:0.16};
  LANES.cong      = {label:"CONGRESS ENABLERS",   color:"#f59e0b", ax:0.70, ay:0.30};
  LANES.axis      = {label:"AUTOCRATIC AXIS",     color:"#22d3ee", ax:0.10, ay:0.62};
  LANES.elop      = {label:"ELECTION-OPS MONEY",  color:"#f472b6", ax:0.28, ay:0.78};

  NODES.push(
    /* --- LOYALIST OPERATIVES --- */
    {id:"vought", name:"Russell Vought", lane:"personnel", r:15,
     note:"OMB Director and the operational brain of Project 2025 — Heritage alum, wrote the personnel and Schedule F chapters, now executing impoundment and agency-shrink from OMB (documented). The single most important bureaucrat of the second term."},
    {id:"stephenmiller", name:"Stephen Miller", lane:"personnel", r:15,
     note:"Deputy chief of staff for policy; founded America First Legal as the pre-administration litigation arm; architect of the mass-deportation programme, third-country removals and the Alien Enemies invocation (documented roles)."},
    {id:"homan", name:"Tom Homan", lane:"personnel", r:13,
     note:"Border czar, ex-ICE director. Credibly reported (2024, covered 2025) to have accepted a $50,000 cash payment in a bag from an undercover FBI agent in a sting — investigation closed by the administration (reported). Runs the arrest-quota regime."},
    {id:"patel", name:"Kash Patel", lane:"personnel", r:13,
     note:"FBI Director. Authored 'Government Gangsters', a literal enemies list of ~60 officials (documented book); confirmed Feb 2025 over FBI-veterans' objections; purged senior bureau ranks (documented)."},
    {id:"bongino", name:"Dan Bongino", lane:"personnel", r:11,
     note:"Deputy FBI Director — podcast host installed over the criminal-investigation side of the bureau (documented appointment)."},
    {id:"gabbard", name:"Tulsi Gabbard", lane:"personnel", r:12,
     note:"Director of National Intelligence; declassified materials targeting Obama-era officials over the 2016 Russia assessment — the intelligence community pointed inward (documented releases, contested framing)."},
    {id:"rfkj", name:"Robert F. Kennedy Jr.", lane:"personnel", r:12,
     note:"HHS Secretary; the anti-vaccine movement's champion now runs public health — ACIP purged and repopulated, mRNA programmes cancelled, MRNA contracts pulled (documented 2025 actions)."},
    {id:"hegseth", name:"Pete Hegseth", lane:"personnel", r:13,
     note:"Defense Secretary; the Signal chat leak — operational strike details sent to a journalist — landed March 2025 (documented); purged the joint staff's senior ranks; renamed programs to political framing."},
    {id:"halligan", name:"Lindsey Halligan", lane:"personnel", r:12,
     note:"Interim US Attorney (Eastern District of Virginia) after the previous attorney resigned rather than bring charges; personally presented the Comey indictment to the grand jury days before the statute ran (documented, Sept 2025). The purest visible instance of a prosecutor produced by demand."},
    {id:"habba", name:"Alina Habba", lane:"personnel", r:11,
     note:"Former Trump personal lawyer; interim US Attorney for New Jersey — attempted the arrest of the Newark mayor, threatened Governor Murphy publicly (documented episodes), later ruled to have been seated unlawfully (court ruling)."},
    {id:"pirro", name:"Jeanine Pirro", lane:"personnel", r:11,
     note:"Fox-host-turned-DC federal prosecutor; pursued political cases in the capital district (documented appointment and prosecutions)."},
    {id:"beattie", name:"Darren Beattie", lane:"personnel", r:10,
     note:"State Department official who fired the head of Radio Free Europe after a resurfaced 2016 appearance with Nick Fuentes (documented, Aug 2025); previously ousted from the first term for the same episode."},
    {id:"lake", name:"Kari Lake", lane:"personnel", r:10,
     note:"Election-denier placed atop the US Agency for Global Media; presided over the effective shutdown of Voice of America (documented, 2025)."},
    {id:"bannon", name:"Steve Bannon", lane:"personnel", r:13,
     note:"War Room host; strategist of 'flooding the zone' and the second-term personnel radicalisation; federal conviction commuted in 2020, pardoned 2021; served time for contempt of Congress (documented)."},
    {id:"kirk", name:"Charlie Kirk", lane:"personnel", r:13,
     note:"Turning Point USA founder; assassinated 10 Sept 2025 at Utah Valley University — a documented political killing that then drove a national free-speech-and-retribution cycle (documented events and aftermath)."},
    {id:"tpusa", name:"Turning Point USA", lane:"personnel", r:12,
     note:"Campus-and-influencer machine; under Erika Kirk's stewardship became the vanguard of the post-assassination mobilisation and the administration's youth pipeline (documented)."},

    /* --- SURVEILLANCE / PARA-MIL --- */
    {id:"anduril", name:"Anduril", lane:"paramil", r:13,
     note:"Palmer Luckey's defense-tech firm; automated surveillance towers across the border and counter-drone systems (documented contracts); the prototype of the 'automatic border'."},
    {id:"luckey", name:"Palmer Luckey", lane:"paramil", r:11,
     note:"Anduril founder; ousted from Oculus after a 2016 pro-Trump donation scandal; now the border-tech magnate (documented career)."},
    {id:"clearview", name:"Clearview AI", lane:"paramil", r:12,
     note:"Facial-recognition firm that scraped billions of images without consent; sold to ICE and hundreds of agencies (documented reporting, multiple privacy-authority fines abroad)."},
    {id:"paragon", name:"Paragon Solutions", lane:"paramil", r:11,
     note:"Israeli spyware maker (Graphite) bought by a US private-equity fund; WhatsApp revealed a 2025 targeting operation against journalists and civil-society figures — including US persons (documented Meta litigation). Government client relationships remain opaque (reported)."},
    {id:"nso", name:"NSO Group", lane:"paramil", r:11,
     note:"Pegasus maker; a US export-blacklisted firm whose tooling tracked dissidents and journalists worldwide (documented)."},
    {id:"geo_corecivic", name:"GEO Group / CoreCivic", lane:"paramil", r:12,
     note:"Private-prison operators holding most ICE detainees; donated to the inaugural and campaign cycles and won expanded detention contracts (documented filings and reporting)."},
    {id:"tarrio", name:"Enrique Tarrio", lane:"paramil", r:11,
     note:"Proud Boys chairman; 22-year seditious-conspiracy sentence for Jan 6 commuted by day-one clemency 2025 (documented)."},
    {id:"rhodes", name:"Stewart Rhodes", lane:"paramil", r:11,
     note:"Oath Keepers founder; 18-year seditious-conspiracy sentence commuted in the same clemency sweep (documented)."},

    /* --- CONGRESS ENABLERS --- */
    {id:"johnson", name:"Mike Johnson", lane:"cong", r:13,
     note:"Speaker of the House; objected to 2020 swing-state electors, shepherds the agenda through the House, and blocked the Epstein-files discharge petition for months (documented record)."},
    {id:"jordan", name:"Jim Jordan", lane:"cong", r:12,
     note:"Judiciary chair and original 'Weaponization' subcommittee creator — the precedent the DOJ's own weaponization unit mirrors (documented)."},
    {id:"thune", name:"John Thune", lane:"cong", r:11,
     note:"Senate Majority Leader; keeps confirmations and the reconciliation agenda moving while oversight dies in committee (documented role)."},
    {id:"banking_gop", name:"Senate Banking GOP block", lane:"cong", r:11,
     note:"The committee shielding Lutnick through the Cantor/Nvidia/Megaspeed hearings (Dec 2026) — majority posture determines whether COI scrutiny survives (documented hearings)."},

    /* --- AUTOCRATIC AXIS --- */
    {id:"bukele", name:"Nayib Bukele", lane:"axis", r:13,
     note:"El Salvador's president; built CECOT, the mega-prison, through emergency-rule arrests of tens of thousands; received US deportees including Kilmar Abrego Garcia despite court orders (documented, 2025). A favourite model cited on the American right."},
    {id:"abrego", name:"Kilmar Abrego Garcia", lane:"axis", r:11,
     note:"Maryland man removed to CECOT in defiance of a court order, then forced through a protracted legal battle over return and prosecution (documented, 2025) — the signature due-process case."},
    {id:"venezuela", name:"Venezuela campaign", lane:"axis", r:12,
     note:"2025–26 lethal strikes on alleged drug vessels plus strikes inside Venezuela and capture pressure on Maduro — justified as counter-narcotics, treated by legal scholars as extrajudicial killings in some instances (documented strikes; the legality contested)."},
    {id:"maduro", name:"Nicolás Maduro", lane:"axis", r:11,
     note:"Venezuelan ruler; the target of the strike campaign and a US-designated narco-terrorist (documented designations)."},

    /* --- ELECTION-OPS MONEY --- */
    {id:"uihlein", name:"Dick Uihlein", lane:"elop", r:12,
     note:"Packaging billionaire; Ed Uihlein Family Foundation among the biggest funders of election-denial litigation and far-right media (documented grant records)."},
    {id:"dunn_wilks", name:"Tim Dunn & Farris Wilks", lane:"elop", r:12,
     note:"Texas oil tycoons funding Christian-nationalist primaries and election machinery; bankroll the Texas House's right flank (documented reporting)."},
    {id:"yass", name:"Jeff Yass", lane:"elop", r:12,
     note:"Billionaire trader; the largest single shareholder of ByteDance/TikTok outside its founders, and a major Club for Growth funder — his stake shadows the TikTok deal (documented)."},
    {id:"mercergf", name:"Rebekah & Robert Mercer", lane:"elop", r:12,
     note:"Brexiteer-and-Trump donors; funded Breitbart and Cambridge Analytica, the psychological-profiling scandal (documented); Rebekah remains a quiet kingmaker."},
    {id:"mitchellelec", name:"Cleta Mitchell", lane:"elop", r:11,
     note:"Election-law operative on the Raffensperger call; now runs the Only Citizens Vote Coalition pushing restrictive registration rules (documented)."},
    {id:"eastman", name:"John Eastman", lane:"elop", r:12,
     note:"The memo author of the fake-elector scheme; disbarred in California for ethics breaches (documented)."},
    {id:"powell", name:"Sidney Powell", lane:"elop", r:11,
     note:"Kraken-lawyer; pleaded guilty in the Georgia case (documented)."},
    {id:"mikedavis", name:"Mike Davis", lane:"elop", r:11,
     note:"Article III Project founder; public threats against 'left-wing' judges and state AGs who challenge the administration (documented statements) — the intimidation layer of the judicial pipeline."},

    /* --- additional court-actor --- */
    {id:"kacsmaryk", name:"Matthew Kacsmaryk", lane:"courts", r:11,
     note:"Amarillo federal judge; the single-judge forum case-shopping magnet for nationwide injunctions (documented docket patterns, mifepristone ruling)."},
    {id:"doge", name:"DOGE", lane:"erode", r:13,
     note:"The Department of Government Efficiency drive (Musk-led into 2025, then absorbed into OMB under Vought): USAID dismantlement, grant cancellations, data-grabs across agencies (documented actions and litigation)."},
    {id:"usaid", name:"USAID demolition", lane:"erode", r:12,
     note:"The agency frozen, absorbed and effectively shuttered in 2025 — 80%+ of programmes cut (documented) — the sharpest single instrument of the impoundment strategy."}
  );

  LINKS.push(
    /* personnel wiring */
    {s:"vought", t:"schedulef", type:"appoint", grade:"documented", label:"OMB director executing the purge he wrote"},
    {s:"vought", t:"impound", type:"legal", grade:"documented", label:"Withholding funds is his signature lever"},
    {s:"vought", t:"doge", type:"appoint", grade:"documented", label:"DOGE absorbed into OMB under his control"},
    {s:"doge", t:"usaid", type:"legal", grade:"documented", label:"The agency dismantled under the DOGE banner"},
    {s:"stephenmiller", t:"ice_expansion", type:"appoint", grade:"documented", label:"Architect of the deportation regime"},
    {s:"stephenmiller", t:"thirdcountry", type:"appoint", grade:"documented", label:"Third-country removal policy author"},
    {s:"homan", t:"ice_expansion", type:"appoint", grade:"documented", label:"Runs arrest quotas"},
    {s:"homan", t:"coi_hub", type:"money", grade:"reported", label:"The $50k bag payment reported and buried"},
    {s:"patel", t:"doj_politicised", type:"appoint", grade:"documented", label:"FBI under an enemies-list author"},
    {s:"bongino", t:"patel", type:"appoint", grade:"documented", label:"Deputy at the FBI"},
    {s:"gabbard", t:"retribution", type:"legal", grade:"documented", label:"Declassification targeting 2016 officials"},
    {s:"rfkj", t:"doe_wright", type:"social", grade:"documented", label:"Cabinet colleagues in the deregulatory bloc"},
    {s:"hegseth", t:"domesticdeploy", type:"appoint", grade:"documented", label:"DoD authorization for domestic use"},
    {s:"halligan", t:"comey", type:"legal", grade:"documented", label:"Indicted Comey days before the statute ran"},
    {s:"halligan", t:"doj_politicised", type:"appoint", grade:"documented", label:"The demand-driven prosecutor"},
    {s:"habba", t:"doj_politicised", type:"appoint", grade:"documented", label:"Personal-lawyer-turned-prosecutor"},
    {s:"pirro", t:"doj_politicised", type:"appoint", grade:"documented", label:"Political prosecutions in DC"},
    {s:"beattie", t:"presshostile", type:"appoint", grade:"documented", label:"Purged a radio chief over a Fuentes tie"},
    {s:"lake", t:"presshostile", type:"appoint", grade:"documented", label:"VOA shutdown under her watch"},
    {s:"bannon", t:"maga_media", type:"social", grade:"documented", label:"War Room as the radicalising broadcast"},
    {s:"kirk", t:"tpusa", type:"social", grade:"documented", label:"Founder"},
    {s:"tpusa", t:"maga_influencers", type:"social", grade:"documented", label:"The campus-influencer pipeline"},
    {s:"kirk", t:"trump", type:"social", grade:"documented", label:"Close ally; assassination Sept 2025"},

    /* paramilitary wiring */
    {s:"luckey", t:"anduril", type:"appoint", grade:"documented", label:"Founder"},
    {s:"anduril", t:"ice_expansion", type:"money", grade:"documented", label:"Border-surveillance contracts"},
    {s:"clearview", t:"ice_expansion", type:"money", grade:"reported", label:"Facial-recognition for enforcement"},
    {s:"paragon", t:"presshostile", type:"legal", grade:"documented", label:"Spyware targeting journalists revealed"},
    {s:"paragon", t:"nso", type:"social", grade:"documented", label:"The Israeli spyware cluster"},
    {s:"geo_corecivic", t:"ice_expansion", type:"money", grade:"documented", label:"Detention contractors expanding"},
    {s:"geo_corecivic", t:"inaugural", type:"money", grade:"documented", label:"Prison-money in the political circuit"},
    {s:"tarrio", t:"j6_rehab", type:"legal", grade:"documented", label:"Seditious-conspiracy sentence commuted"},
    {s:"rhodes", t:"j6_rehab", type:"legal", grade:"documented", label:"Seditious-conspiracy sentence commuted"},

    /* congress wiring */
    {s:"johnson", t:"trump", type:"appoint", grade:"documented", label:"Speaker driving the agenda through the House"},
    {s:"johnson", t:"epstein_files", type:"legal", grade:"documented", label:"Blocked the discharge petition for months"},
    {s:"jordan", t:"weaponization", type:"appoint", grade:"documented", label:"Created the congressional weaponization subcommittee"},
    {s:"thune", t:"trump", type:"appoint", grade:"documented", label:"Senate Majority Leader enabling confirmations"},
    {s:"banking_gop", t:"warren", type:"legal", grade:"reported", label:"Committee posture determines the Lutnick scrutiny"},

    /* axis wiring */
    {s:"bukele", t:"abrego", type:"legal", grade:"documented", label:"Held Abrego Garcia in CECOT despite court orders"},
    {s:"bukele", t:"trump", type:"social", grade:"documented", label:"Alliance and mutual praise; White House visit 2025"},
    {s:"venezuela", t:"maduro", type:"legal", grade:"documented", label:"Strikes and capture pressure on the regime"},
    {s:"venezuela", t:"oilruns", type:"money", grade:"reported", label:"Oil-market sensitivity of the campaign"},

    /* election-ops wiring */
    {s:"uihlein", t:"election_sub", type:"money", grade:"documented", label:"Funder of election-denial litigation"},
    {s:"dunn_wilks", t:"redistrict", type:"money", grade:"documented", label:"Texas map politics financed"},
    {s:"yass", t:"tiktok", type:"money", grade:"documented", label:"ByteDance stake shaping the deal politics"},
    {s:"mercergf", t:"maga_media", type:"money", grade:"documented", label:"Breitbart and Cambridge Analytica lineage"},
    {s:"mitchellelec", t:"election_admin", type:"legal", grade:"documented", label:"Restrictive-registration coalition"},
    {s:"eastman", t:"election_sub", type:"legal", grade:"documented", label:"Fake-elector memo author"},
    {s:"powell", t:"election_sub", type:"legal", grade:"documented", label:"Georgia plea"},
    {s:"mikedavis", t:"fedsoceco", type:"social", grade:"documented", label:"Judicial-intimidation layer of the pipeline"},
    {s:"mikedavis", t:"scotus", type:"social", grade:"documented", label:"Threats directed at judges who rule against the administration"},

    /* misc */
    {s:"kacsmaryk", t:"scotus", type:"legal", grade:"documented", label:"Forum-shopped rulings climb the appellate ladder"},
    {s:"usaid", t:"impound", type:"legal", grade:"documented", label:"The flagship impoundment casualty"}
  );
  /* ============ end ADDENDUM v8 ============ */

  /* ============ ADDENDUM v9 — ROTATION: STATES / HEALTH / EPSTEIN ======== */

  LANES.state = {label:"STATE / GOVERNORS",    color:"#84cc16", ax:0.54, ay:0.68};
  LANES.health= {label:"HEALTH / SCIENCE",     color:"#2dd4bf", ax:0.02, ay:0.16};

  NODES.push(
    /* --- STATE-LEVEL --- */
    {id:"abbott", name:"Greg Abbott", lane:"state", r:12,
     note:"Texas governor driving the mid-decade redistricting that triggered the national map war (documented, 2025); border Operation Lone Star as the template for state-level enforcement theatre."},
    {id:"paxton", name:"Ken Paxton", lane:"state", r:12,
     note:"Texas AG; impeached by his own state House (2023, acquitted), then a primary challenge to Senator Cornyn (2025-26); sued on the 2020 election outcome and remains the litigation-first model of partisan legal office (documented)."},
    {id:"desantis", name:"Ron DeSantis", lane:"state", r:12,
     note:"Florida governor; the pre-2025 laboratory — immigration enforcement districts, university trustee takeovers, Disney retaliation — much of it federalised in the second term (documented record)."},
    {id:"moody", name:"Pam Bondi (FL era)", lane:"state", r:10,
     note:"Her Florida AG years — the Trump-foundation-era legal alliance that preceded the federal role; the archetype of the state-level pipeline into the cabinet (documented)."},
    {id:"noem_state", name:"Kristi Noem (SD era)", lane:"state", r:10,
     note:"As South Dakota governor: National Guard deployment to the border funded by a private donor (documented, 2021); removed for cause from a homeland-security textbook over partisan content (documented, 2024); then DHS Secretary."},
    {id:"raffensperger", name:"Brad Raffensperger", lane:"state", r:11,
     note:"Georgia Secretary of State; resisted the famous 'find 11,780 votes' call (documented recording), then signed the state's new restrictive election law anyway (documented, 2021) — resistance and concession in one career."},
    /* --- HEALTH / SCIENCE DISMANTLEMENT --- */
    {id:"bhattacharya", name:"Jay Bhattacharya (NIH)", lane:"health", r:12,
     note:"NIH Director; Great Barrington Declaration co-author now running the agency — grant cancellations targeting vaccine hesitancy research, gender medicine and misinformation studies (documented terminations, 2025)."},
    {id:"makary", name:"Marty Makary (FDA)", lane:"health", r:11,
     note:"FDA Commissioner; the covid-vaccine approval restrictions for healthy adults under 65, announced with Prasad, bypassed the normal advisory committee (documented, May 2025)."},
    {id:"prasad", name:"Vinay Prasad (CBER)", lane:"health", r:10,
     note:"Installed atop FDA's vaccine division; briefly ousted after online pressure campaigns from the right, then reinstated — the turbulence documented across May-Aug 2025."},
    {id:"mrna_cancel", name:"mRNA programme cancellation", lane:"health", r:12,
     note:"HHS cancelled ~$500M in mRNA vaccine contracts including Moderna bird-flu preparations (documented, Aug 2025) — capacity retired mid-pandemic-preparedness."},
    {id:"cdc_gun_depot", name:"CDC gutting", lane:"health", r:12,
     note:"CDC saw mass layoffs, the injury-centre leadership churn, and Monarez's firing after resisting vaccine-directives (documented, Aug-Sep 2025) — the public-health agency led by decree."},
    {id:"climate_science_purge", name:"Climate science purge", lane:"health", r:12,
     note:"NOAA contract terminations, the National Climate Assessment author dismissals, EPA endangerment-finding rollback proposed (documented, 2025) — the empirical record itself under deletion."},
    {id:"stargate_health", name:"TrumpRx / pharma pricing deal", lane:"health", r:11,
     note:"Pfizer/AstraZeneca 'most favoured nation' pricing deals announced on the White House lawn alongside TrumpRx — an intervention with genuine policy stakes and heavy industry opt-in (documented, Oct 2025)."},

    /* --- EPSTEIN-ORBIT DEEP FILL --- */
    {id:"dubin", name:"Glenn Dubin", lane:"epstein", r:11,
     note:"Billionaire hedge-fund manager; flight logs and unsealed records connect him to Epstein's travel and circle (documented records; he denies wrongdoing)."},
    {id:"eva_dubin", name:"Eva Andersson-Dubin", lane:"epstein", r:10,
     note:"Epstein's former girlfriend and physician; her medical foundation received his donations; named in unsealed filings (documented records)."},
    {id:"derschowitz", name:"Alan Dershowitz", lane:"epstein", r:11,
     note:"Epstein's lawyer and a documented member of the flight circle; named in the Guiffre civil suit; disputed the claims and was later dropped from them in the unsealed settlement amendments (documented)."},
    {id:"prince_andrew", name:"Prince Andrew", lane:"epstein", r:12,
     note:"Settled Giuffre's suit for a reported £12M (2022, reported figure); photos and hotel stay on record; his Epstein ties cost him royal duties permanently (documented)."},
    {id:"nada", name:"Noam Chomsky", lane:"epstein", r:10,
     note:"Documented scheduled meetings and flights with Epstein post-conviction, per the 2023 WSJ schedule release — the intellectual left's own entanglement footnote."},
    {id:"katie_johnson", name:"'Katie Johnson' allegation", lane:"epstein", r:10,
     note:"A 2016 federal suit alleging Trump and Epstein assaulted a 13-year-old, withdrawn before service; reported widely as uncorroborated and never adjudicated (alleged — single-source). Kept only as the boundary-marker that allegations in this orbit are of varying quality."},

    /* --- epstein finance/court extras --- */
    {id:"usvi_suit", name:"USVI v. JPMorgan", lane:"epstein", r:11,
     note:"The US Virgin Islands attorney general's suit that extracted JPMorgan's $75M settlement and surfaced internal bank emails on Epstein's trafficking (documented court record)."},
    {id:"staley", name:"Jes Staley", lane:"epstein", r:11,
     note:"Former Barclays CEO; the FCA banned him over his Epstein relationship ('blood and bone' correspondence, documented) — the cleanest executive accountability to date on the finance side."},
    {id:"hotslabs", name:"Epstein Properties (NY/VI/NM)", lane:"epstein", r:11,
     note:"The 9 East 71st townhouse, Little St James and Zorro Ranch — the physical network; the estate's victim-compensation fund paid ~$125M (documented)."},
    {id:"accenture_files", name:"Epstein Organisation (Financial Trust Co.)", lane:"epstein", r:10,
     note:"His financial apparatus — Southern Trust, Financial Trust Co. — the vehicles prosecutors traced money through; detail lives in the public court record (documented)."},

    /* --- state/health cross nodes --- */
    {id:"texas_map_war", name:"National map war (2025-26)", lane:"state", r:12,
     note:"Texas redrew, California counter-propositioned (Prop 50 passed Nov 2025), Indiana and Missouri mid-cycle follow-ups — the House majority contested map-on-map (documented)."}
  );

  LINKS.push(
    /* state wiring */
    {s:"abbott", t:"redistrict", type:"legal", grade:"documented", label:"Drove the Texas mid-cycle gerrymander"},
    {s:"abbott", t:"texas_map_war", type:"legal", grade:"documented", label:"Started the national map war"},
    {s:"texas_map_war", t:"redistrict", type:"legal", grade:"documented", label:"Same contest, national frame"},
    {s:"paxton", t:"election_sub", type:"legal", grade:"documented", label:"2020 election litigation pioneer"},
    {s:"desantis", t:"ice_expansion", type:"legal", grade:"documented", label:"Florida's enforcement model federalised"},
    {s:"moody", t:"bondi", type:"social", grade:"documented", label:"Same person; the state-to-cabinet pipeline"},
    {s:"noem_state", t:"noem", type:"social", grade:"documented", label:"Her DHS role continues the governor record"},
    {s:"raffensperger", t:"election_sub", type:"legal", grade:"documented", label:"The recorded pressure call"},

    /* health wiring */
    {s:"rfkj", t:"bhattacharya", type:"appoint", grade:"documented", label:"HHS picks its NIH director"},
    {s:"rfkj", t:"makary", type:"appoint", grade:"documented", label:"HHS picks its FDA commissioner"},
    {s:"makary", t:"prasad", type:"appoint", grade:"documented", label:"CBER leadership churn"},
    {s:"rfkj", t:"mrna_cancel", type:"legal", grade:"documented", label:"Contract cancellations under his HHS"},
    {s:"rfkj", t:"cdc_gun_depot", type:"legal", grade:"documented", label:"CDC restructuring under decree"},
    {s:"epa_zeldin", t:"climate_science_purge", type:"legal", grade:"documented", label:"Endangerment-finding rollback"},
    {s:"stargate_health", t:"trump", type:"money", grade:"documented", label:"Pharma pricing deals announced with him"},

    /* epstein deep wiring */
    {s:"dubin", t:"epstein", type:"social", grade:"documented", label:"Flight-log and unsealed-records circle"},
    {s:"eva_dubin", t:"epstein", type:"social", grade:"documented", label:"Named in unsealed filings"},
    {s:"derschowitz", t:"epstein", type:"social", grade:"documented", label:"Lawyer and flight companion"},
    {s:"prince_andrew", t:"epstein", type:"social", grade:"documented", label:"Settled Giuffre suit; stripped of duties"},
    {s:"nada", t:"epstein", type:"social", grade:"documented", label:"Post-conviction meetings on the record"},
    {s:"katie_johnson", t:"trump", type:"legal", grade:"alleged", label:"Withdrawn, uncorroborated 2016 suit — boundary marker"},
    {s:"katie_johnson", t:"epstein", type:"legal", grade:"alleged", label:"Named in the same withdrawn suit"},
    {s:"usvi_suit", t:"jpm", type:"legal", grade:"documented", label:"Extracted the $75M settlement"},
    {s:"usvi_suit", t:"epstein", type:"legal", grade:"documented", label:"Surfaced internal bank emails"},
    {s:"staley", t:"jpm", type:"appoint", grade:"documented", label:"Former JPM private-bank head, later Barclays"},
    {s:"staley", t:"epstein", type:"social", grade:"documented", label:"The 'blood and bone' correspondence"},
    {s:"hotslabs", t:"epstein", type:"money", grade:"documented", label:"The physical properties"},
    {s:"accenture_files", t:"epstein", type:"money", grade:"documented", label:"The financial vehicles prosecutors traced"}
  );
  /* ============ end ADDENDUM v9 ============ */

  /* ============ ADDENDUM v10 — ROTATION 2: FINANCE / STATE JUDICIARY / CORRIDORS */

  LANES.corridor = {label:"SANCTIONS CORRIDORS", color:"#c026d3", ax:0.76, ay:0.76};
  LANES.statejud = {label:"STATE JUDICIARY / SOS", color:"#65a30d", ax:0.40, ay:0.56};

  NODES.push(
    /* --- FINANCE / ENABLERS DEEP FILL --- */
    {id:"apollo_blackstone", name:"Apollo / Blackstone orbit", lane:"enablers", r:13,
     note:"The private-credit giants profiting from the era's borrowing boom; Apollo's Leon Black already documented in the Epstein lane. Private equity's expansion into 401(k)s (the Lever-reported rule) routes retirement savings into these houses (documented filings)."},
    {id:"icahn", name:"Carl Icahn", lane:"enablers", r:11,
     note:"Activist investor and long-time Trump friend; disclosed a $1M inaugural-cycle role; his energy bets rode the deregulation wave (documented disclosure, reporting)."},
    {id:"spac_wave", name:"SPAC / crypto-equity wave", lane:"enablers", r:12,
     note:"Cantor's Brandon-Lutnick SPACs (Cantor Equity Partners) channelled the era's crypto-treasury listings — Twenty One Capital and similar vehicles turning token holdings into public equities (documented listings)."},
    {id:"twentyone", name:"Twenty One Capital (XXI)", lane:"crypto", r:11,
     note:"Bitcoin-treasury vehicle backed by Tether and Cantor via the Brandon-Lutnick SPAC structure (documented filings) — the direct Tether↔Cantor equity bridge that House Democrats probe."},
    {id:"td_bank", name:"TD Bank plea", lane:"enablers", r:11,
     note:"Pleaded guilty (Oct 2024) to conspiracy to commit money laundering, paying ~$1.8B in penalties for cartel-linked laundering through its branches (documented DOJ resolution) — the modern face of banking's enforcement problem."},
    {id:"cryptoclean", name:"Crypto-laundering syndicates", lane:"crypto", r:12,
     note:"The documented post-2022 laundering layer: Sinbad mixer sanctions (2023), Lazarus-linked flows, atomic-wallet and coin-chair hacks — the technical substrate below the political-crypto stories (documented OFAC actions)."},
    {id:"brianbrooks", name:"Brian Brooks (OCC era)", lane:"enablers", r:10,
     note:"Acting comptroller who pushed the fintech-charter opening for crypto banks (documented, 2020) — the regulatory groundwork that mainstreamed the dollars later in play."},
    {id:"miller_value", name:"Bill Miller (Legg Mason)", lane:"enablers", r:10,
     note:"Funded the 2020-24 conservative legal battles via grants from his foundation to Federalist-society-adjacent causes (documented grants) — buy-side money meeting the judicial pipeline."},

    /* --- STATE JUDICIARY / SECRETARIES OF STATE --- */
    {id:"tx_supremect", name:"Texas Supreme Court", lane:"statejud", r:11,
     note:"All-Republican elected court; drew the abortion-transport rulings and the 2020 election-suit posture of the state's legal machine (documented docket)."},
    {id:"paxton_impeach", name:"Paxton impeachment (2023)", lane:"statejud", r:11,
     note:"The state House's impeachment on bribery and abuse charges; acquitted in the Texas Senate by a party-line vote (documented) — the machinery protecting its own."},
    {id:"fl_supremect", name:"Florida Supreme Court", lane:"statejud", r:10,
     note:"Post-DeSantis appointments remade the court; signed off on the abortion and marijuana amendments being narrowed by implementation fights (documented rulings)."},
    {id:"wi_supremect", name:"Wisconsin Supreme Court flip", lane:"statejud", r:11,
     note:"Crawford's 2025 win flipped the court liberal with an election record crushed by outside spending incl. Musk's ballot-award gambit (documented election). The battleground proves courts are now partisan frontline elections."},
    {id:"sos_machine", name:"Secretary-of-State pipeline (AFPF/Heritage)", lane:"statejud", r:12,
     note:"Heritage Action and allied groups recruit and fund SOS candidates and litigation nationally; model election-integrity bills drafted centrally and introduced state-by-state (documented bill-tracking)."},

    /* --- SANCTIONS CORRIDORS --- */
    {id:"cyprus", name:"Cyprus Confidential corridor", lane:"corridor", r:12,
     note:"ICIJ's 2023 investigation mapped Cyprus as the conduit for Russian oligarch wealth into Europe — passports, banks, and $175B+ in exposures (documented leak reporting)."},
    {id:"dubaix", name:"Dubai Unlocked / real estate", lane:"corridor", r:12,
     note:"C4ADS-OCCRP data on Dubai property exposing sanctioned and criminal wealth parked in emirate towers — including politically-exposed Americans and Russians alike (documented, 2024)."},
    {id:"czechpass", name:"Golden-passport industry", lane:"corridor", r:11,
     note:"Malta and Cyprus investment-citizenship schemes selling visas to sanctioned wealth; EU courts ordered Malta to end its programme (documented rulings)."},
    {id:"shamoo", name:"Shadow fleet", lane:"corridor", r:13,
     note:"The 600+ tanker 'ghost fleet' carrying Russian oil above the G7 price cap under welded-over flags — the physical oil corridor that keeps Moscow funded (documented tracking by Windward/KSE)."},
    {id:"uae_discretion", name:"UAE sanctions gap", lane:"corridor", r:12,
     note:"Emirates' non-enforcement of Western sanctions on re-exports to Russia — dual-use goods and microchips routed through Dubai and Sharjah free zones (documented export-control reporting); same sovereignty hosting MGX, G42 and Aryam."},
    {id:"hongkong_route", name:"Hong Kong re-export route", lane:"corridor", r:11,
     note:"Post-2022 chip and electronics re-exports through Hong Kong intermediaries reaching Russia; US export-control designations followed (documented BIS actions)."},
    {id:"armenia_centralasia", name:"Armenia / Central Asia intermediaries", lane:"corridor", r:11,
     note:"Re-export hubs for sanctioned components via Armenia, Kazakhstan and Kyrgyzstan — trade surges documented by customs data, designated in successive export-control rounds (documented)."},
    {id:"orban_energy", name:"Hungary's energy exemption", lane:"corridor", r:11,
     note:"Orbán's pipeline-and-nuclear carve-outs keep Budapest inside both the EU and Russian energy orbit (documented sanctions negotiations) — the insider-corridor paradox."}
  );

  LINKS.push(
    /* finance */
    {s:"apollo_blackstone", t:"pe_401k", type:"money", grade:"documented", label:"PE-in-401(k) rule routes retirement savings in"},
    {s:"apollo_blackstone", t:"black", type:"social", grade:"documented", label:"Leon Black of Apollo — the Epstein payer"},
    {s:"icahn", t:"inaugural", type:"money", grade:"documented", label:"Inaugural-cycle giving"},
    {s:"spac_wave", t:"twentyone", type:"money", grade:"documented", label:"Brandon-Lutnick SPAC as the listing vehicle"},
    {s:"twentyone", t:"tether", type:"money", grade:"documented", label:"Tether-backed treasury vehicle"},
    {s:"twentyone", t:"brandon_lutnick", type:"money", grade:"documented", label:"His SPAC structure sponsors it"},
    {s:"td_bank", t:"cryptoclean", type:"money", grade:"documented", label:"Cartel-linked laundering passed through the bank"},
    {s:"cryptoclean", t:"binance", type:"money", grade:"documented", label:"The compliance pressure that shaped CZ's plea"},
    {s:"brianbrooks", t:"spac_wave", type:"social", grade:"documented", label:"Regulatory groundwork years earlier"},
    {s:"miller_value", t:"fedsoceco", type:"money", grade:"documented", label:"Legal-movement funding from buy-side wealth"},

    /* state judiciary */
    {s:"tx_supremect", t:"paxton_impeach", type:"legal", grade:"documented", label:"Same legal machine, protective outcome"},
    {s:"paxton_impeach", t:"paxton", type:"legal", grade:"documented", label:"Impeached, then acquitted by party line"},
    {s:"fl_supremect", t:"desantis", type:"appoint", grade:"documented", label:"Remade by his appointments"},
    {s:"wi_supremect", t:"uihlein", type:"money", grade:"documented", label:"Record outside spending in the court race (Uihlein-family grants track the spend)"},
    {s:"sos_machine", t:"votersuppress", type:"legal", grade:"documented", label:"Model bills feeding the suppression toolkit"},
    {s:"sos_machine", t:"heritage", type:"social", grade:"documented", label:"Heritage Action recruits and drafts"},

    /* corridors */
    {s:"cyprus", t:"deripaska", type:"money", grade:"documented", label:"Cyprus Confidential mapped his structures"},
    {s:"dubaix", t:"kremlev", type:"money", grade:"reported", label:"IB Challenger Dubai routing in the wedding story"},
    {s:"shamoo", t:"gazprom", type:"money", grade:"documented", label:"The oil corridor keeping Moscow funded"},
    {s:"uae_discretion", t:"tahnoon", type:"money", grade:"documented", label:"Same sovereignty hosts his vehicles"},
    {s:"uae_discretion", t:"hongkong_route", type:"money", grade:"reported", label:"Parallel re-export geographies"},
    {s:"armenia_centralasia", t:"hongkong_route", type:"money", grade:"documented", label:"Intermediary routes converge"},
    {s:"orban_energy", t:"orban", type:"money", grade:"documented", label:"His sanctions carve-outs"},
    {s:"orban_energy", t:"mkb", type:"money", grade:"reported", label:"The banking partner in FTM's reporting"}
  );
  /* ============ end ADDENDUM v10 ============ */

  /* ============ ADDENDUM v11 — THE CORPORATE CONNECTION ============ */
  /* How the corporate layer attaches: donations, contracts, regulatory  */
  /* relief, board seats, legal cover. Grades as throughout.             */

  LANES.corp = {label:"CORPORATE AMERICA", color:"#e879f9", ax:0.66, ay:0.14};

  NODES.push(
    /* --- tech's tribute --- */
    {id:"apple", name:"Apple", lane:"corp", r:12,
     note:"$1M to the inaugural; Cook personally pledged more publicly (documented). Tariff exemptions for Apple products followed — the visible transaction of protection for tribute (documented reporting)."},
    {id:"amazon", name:"Amazon / Bezos", lane:"corp", r:13,
     note:"$40M Melania-documentary deal with Amazon Prime (documented) on top of the $1M inaugural gift; Bezos's Washington Post killed its presidential-endorsement and relaunched as a Trump-friendly opinion section (documented decisions)."},
    {id:"google", name:"Google / Alphabet", lane:"corp", r:13,
     note:"$1M to the inaugural plus an antitrust settlement posture that softened DOJ remedies (documented); hosted the tech dinner; Pichai at the inauguration (documented)."},
    {id:"meta_settle", name:"Meta's settlement", lane:"corp", r:12,
     note:"$25M settled Trump's suit over the 2021 account suspension (documented, Jan 2025) — a private company paying a sitting president's personal claim; the settlement reshaped Meta's moderation posture (documented policy shifts)."},
    {id:"qualcomm_uber", name:"Qualcomm / Uber", lane:"corp", r:10,
     note:"Each $1M to the inaugural — the broad tech submission pattern beyond the famous names (documented filings)."},
    {id:"goldman_jpm", name:"Goldman Sachs / JPMorgan", lane:"corp", r:13,
     note:"Dimon flirted with endorsing; Goldman's executives seeded administration roles (documented). The finance establishment's accommodation: donate, serve, deregulate — the Wall Street bargain returns."},
    {id:"blackrock", name:"BlackRock / Larry Fink", lane:"corp", r:12,
     note:"The asset-management giant positioned inside the AI-infrastructure boom (Stargate-adjacent financing) while abandoning DEI commitments under political pressure (documented 2025 announcements)."},
    {id:"pharma_ceos", name:"Pharma CEOs at the table", lane:"corp", r:12,
     note:"Eli Lilly, Pfizer, AstraZeneca chiefs in the Oval for the MFN pricing deals — genuine policy concession traded for tariff relief and favourable headlines (documented, Oct 2025)."},
    {id:"auto_bailout_tariffs", name:"Auto industry's tariff bargain", lane:"corp", r:11,
     note:"Ford, GM and Stellantis absorbed tariffs while lobbying for carve-outs — got partial relief plus relaxed emissions and AV rules (documented executive actions, 2025)."},
    {id:"crane_lawfirm", name:"Law firms' capitulation", lane:"corp", r:14,
     note:"Paul Weiss, Skadden, Milbank and others gave pro-bono commitments worth nine figures and dropped clients to escape executive orders targeting them (documented agreements, 2025); Perkins Coie and Jenner & Block fought in court and won interim rulings (documented). The legal profession's split response — collapse vs. resistance — is its own lesson."},
    {id:"college_board_gifts", name:"Universities' bargains", lane:"corp", r:11,
     note:"Beyond Columbia's settlement: Brown, Penn and Harvard's mixed responses — funding restored in exchange for oversight and speech concessions (documented 2025 agreements)."},
    {id:"media_bargains", name:"Media corporate capitulations", lane:"corp", r:13,
     note:"CBS/Paramount settled Trump's 60 Minutes suit for ~$16M while its Skydance merger awaited approval (documented); ABC settled a defamation suit for $15M plus legal fees (documented); Meta settled as above. Litigation as a tax on networks' independence."},
    {id:"crypto_industry", name:"Crypto industry lobbying", lane:"corp", r:12,
     note:"Coinbase, Ripple and Robinhood's joint PAC spending exceeded $100M in the 2024 cycle (documented FEC); rewarded with the GENIUS Act and SEC dropping suits (documented 2025)."},
    {id:"defense_primes", name:"Defense primes", lane:"corp", r:12,
     note:"Lockheed, RTX, GD and Boeing navigating tariff and procurement politics; the Golden Dome missile-defense concept floats toward $175B in contracts (documented proposals)."},
    {id:"palantir_contracts", name:"Palantir's government stack", lane:"corp", r:13,
     note:"ImmigrationOS for ICE, the army's TITAN and Maven expansion, NHS data deals abroad (documented contracts). Karp's Democratic-donor posture masks a product line that is the administrative backbone of the enforcement state."},
    {id:"coreweave_neocloud", name:"CoreWeave / neocloud bubble", lane:"corp", r:12,
     note:"GPU-cloud intermediaries financed by Nvidia itself; debt-funded compute buildout with circular vendor financing — a systemic fragility inside the AI boom (documented filings and financial reporting)."},
    {id:"sovereign_ai_deals", name:"Sovereign-AI deal circuit", lane:"corp", r:12,
     note:"G42, MGX, Gulf sovereign funds and the chip frameworks — deals where state-backed capital buys compute and goodwill simultaneously; the commercial statecraft fusion (documented)."},
    {id:"sinclair", name:"Sinclair / Nexstar", lane:"corp", r:12,
     note:"Local-TV duopoly pre-empting ABC affiliates over the Kimmel suspension (documented, Sept 2025); Sinclair's news-centralization model is the infrastructure of coordinated local messaging."},
    {id:"loomer_influencer_pay", name:"Influencer payroll", lane:"corp", r:11,
     note:"Documented paid-influencer networks (Tenex, Turning Point's youth-media apparatus) converting corporate and foreign money into talking points (Severns/WSJ reporting)."},
    {id:"harley_exempt", name:"Harley-Davidson & cherry growers", lane:"corp", r:10,
     note:"The bailout-fringe: brand-loyal industries negotiating individually for tariff relief — protection as personal dispensation rather than policy (documented, 2025)."},
    {id:"boeing_gift_qatar", name:"Boeing & the 747", lane:"corp", r:11,
     note:"Qatar's 747-8 gift routed for Air Force One use; Boeing simultaneously negotiating defence contracts worth multiples of the jet's value (documented). The optics of statecraft and commerce entangled."},
    {id:"usc_trojan", name:"Sports leagues' alignments", lane:"corp", r:10,
     note:"NFL, UFC and golf's steady Trump positioning — LIV's PIF sponsorship, the White House UFC card, trans-athlete edicts welcomed by commissioners (documented events)."}
  );

  LINKS.push(
    /* tech tribute */
    {s:"apple", t:"trump", type:"money", grade:"documented", label:"$1M inaugural; tariff carve-outs followed"},
    {s:"amazon", t:"inaugural", type:"money", grade:"documented", label:"$1M; $40M Melania documentary on top"},
    {s:"google", t:"inaugural", type:"money", grade:"documented", label:"$1M; softened antitrust posture"},
    {s:"meta_settle", t:"trump", type:"money", grade:"documented", label:"$25M personal-account settlement"},
    {s:"meta_settle", t:"zuck", type:"social", grade:"documented", label:"Meta's settlement decision"},
    {s:"qualcomm_uber", t:"inaugural", type:"money", grade:"documented", label:"$1M each"},
    {s:"bigtech", t:"qualcomm_uber", type:"money", grade:"documented", label:"Included in the documented $1M club"},

    /* finance */
    {s:"goldman_jpm", t:"lutnick", type:"social", grade:"documented", label:"Finance-executive-to-cabinet pipeline peer"},
    {s:"goldman_jpm", t:"pe_401k", type:"money", grade:"documented", label:"Asset managers positioned for the retirement inflows"},
    {s:"blackrock", t:"grid_ai", type:"money", grade:"reported", label:"AI-infrastructure financing exposure"},
    {s:"blackrock", t:"anti_dei_retreat", type:"social", grade:"documented", label:"DEI abandonment under political pressure"},

    /* pharma / autos */
    {s:"pharma_ceos", t:"stargate_health", type:"money", grade:"documented", label:"MFN pricing deals at the White House"},
    {s:"pharma_ceos", t:"trump", type:"money", grade:"documented", label:"Concessions traded for tariff relief"},
    {s:"auto_bailout_tariffs", t:"trump", type:"money", grade:"documented", label:"Partial carve-outs, relaxed emissions and AV rules"},

    /* legal/media capitulation */
    {s:"crane_lawfirm", t:"trump", type:"legal", grade:"documented", label:"Nine-figure pro-bono commitments to escape EOs"},
    {s:"crane_lawfirm", t:"scotus", type:"legal", grade:"documented", label:"Perkins Coie and Jenner won interim rulings"},
    {s:"media_bargains", t:"defamation_suits", type:"legal", grade:"documented", label:"Settlements as the cost-imposition outcome"},
    {s:"media_bargains", t:"dellison", type:"money", grade:"documented", label:"Paramount's $16M CBS settlement during merger review"},
    {s:"media_bargains", t:"fcc_carr", type:"legal", grade:"documented", label:"FCC leverage ran in parallel with the merger timeline"},

    /* crypto / defense */
    {s:"crypto_industry", t:"inaugural", type:"money", grade:"documented", label:"PAC spend exceeding $100M in the cycle"},
    {s:"crypto_industry", t:"cz", type:"social", grade:"documented", label:"Industry's poster case rewarded with pardon"},
    {s:"crypto_industry", t:"sec_wlf", type:"legal", grade:"reported", label:"SEC posture shift across the industry"},
    {s:"defense_primes", t:"golden_dome", type:"money", grade:"documented", label:"$175B missile-defense concept in procurement"},
    {s:"defense_primes", t:"venezuela", type:"money", grade:"reported", label:"Strike campaign sustains procurement demand"},
    {s:"palantir_contracts", t:"ice_expansion", type:"money", grade:"documented", label:"ImmigrationOS as the enforcement backbone"},
    {s:"palantir_contracts", t:"thiel", type:"appoint", grade:"documented", label:"Chairman's network opens the doors"},
    {s:"coreweave_neocloud", t:"stargate", type:"money", grade:"reported", label:"Circular GPU financing inside the AI boom"},
    {s:"coreweave_neocloud", t:"nvidia", type:"money", grade:"reported", label:"Nvidia finances its own customers"},
    {s:"sovereign_ai_deals", t:"g42", type:"money", grade:"documented", label:"The Gulf compute circuit"},
    {s:"sovereign_ai_deals", t:"chips", type:"money", grade:"documented", label:"Sovereign capital meets export frameworks"},

    /* media infra */
    {s:"sinclair", t:"fcc_carr", type:"legal", grade:"documented", label:"The Kimmel pre-emption under FCC pressure"},
    {s:"sinclair", t:"presshostile", type:"social", grade:"documented", label:"Local-news coordination infrastructure"},
    {s:"loomer_influencer_pay", t:"maga_influencers", type:"money", grade:"reported", label:"Payroll layer beneath the influencer economy"},
    {s:"loomer_influencer_pay", t:"tpusa", type:"money", grade:"reported", label:"Youth-media apparatus funding"},

    /* misc */
    {s:"harley_exempt", t:"trump", type:"money", grade:"documented", label:"Individual dispensation bargaining"},
    {s:"boeing_gift_qatar", t:"qatarroyal", type:"money", grade:"documented", label:"The gifted jet context"},
    {s:"usc_trojan", t:"livgolf", type:"money", grade:"documented", label:"PIF sports-sponsorship circuit"},
    {s:"usc_trojan", t:"ufc_whitehouse", type:"event", grade:"documented", label:"The White House card"},

    /* new node cross */
    {s:"anti_dei_retreat", t:"rufo", type:"social", grade:"documented", label:"His pressure campaign prompted the retreats"},
    {s:"golden_dome", t:"trump", type:"appoint", grade:"documented", label:"Signature defence initiative"}
  );
  /* ============ end ADDENDUM v11 ============ */

  NODES.push(
    {id:"anti_dei_retreat", name:"Corporate DEI retreat", lane:"corp", r:12,
     note:"Walmart, Amazon, McDonald's, Ford, Lowe's, Meta and others dropped DEI programmes through 2024-25 after Rufo's campaigns and ROE-adjacent shareholder threats (documented announcements). BlackRock and Goldman followed with language changes (documented)."},
    {id:"golden_dome", name:"Golden Dome (missile defence)", lane:"corp", r:11,
     note:"Trump's $175B missile-defence initiative announced 2025 (documented) — a procurement bonanza shaped without normal competition processes (reported)."}
  );

  /* ============ ADDENDUM v12 — REGULATOR-CAPTURE & NO-BID LEDGER ========= */
  /* Mechanism ledger: regulated-party-in-charge, no-bid awards, and      */
  /* squashed inquiries, each cross-referenced to the gift/donation/      */
  /* investment on the other side of the ledger.                          */

  LANES.capture = {label:"CAPTURE / NO-BID LEDGER", color:"#b91c1c", ax:0.86, ay:0.48};

  NODES.push(
    {id:"capture_hub", name:"Quid pro quo ledger", lane:"capture", r:16,
     note:"Summary node: each spoke pairs a government act with the private consideration on the other side. Grades state the evidentiary basis."},
    {id:"faa_starlink", name:"FAA / Starlink no-bid", lane:"capture", r:13,
     note:"FAA began testing Starlink terminals for its aging telecom network weeks after the administration signalled Verizon's contract could shift (reported, Feb-Mar 2025); Musk participated in FAA briefings while his companies face FAA regulation and billion-dollar federal business (documented conflicts flagged by ethics lawyers). Heritage's Project 2025 argued the FAA should be run like a business with industry input — the philosophy precedes the award (documented proposal). No competitive bid was run for the swap (reported)."},
    {id:"alligator_alcatraz", name:"Alligator Alcatraz (FL)", lane:"capture", r:13,
     note:"Everglades immigrant-detention camp built in about a week on state land at ~$450M/year scale; per-bed costs reported far above comparable facilities; no competitive bidding — state emergency procurement (documented reporting, 2025). Contractors and landowners tied to GOP fundraising circles (reported)."},
    {id:"ice_bed_markup", name:"ICE bed-rate overpayments", lane:"capture", r:12,
     note:"Government-watchdog reporting documented ICE paying above negotiated daily rates to private detention operators as capacity surged, with GEO/CoreCivic the main beneficiaries (reported, 2025-26); the same operators donated heavily to Trump-affiliated committees (documented filings)."},
    {id:"trump_dinner", name:"$TRUMP holder dinner", lane:"capture", r:13,
     note:"May 2025: top-220 holders of the president's memecoin invited to a White House dinner; the largest wallet spent ~$18M on the coin for the access tier (documented on-chain data, reporting). Direct pay-to-play geometry: token price support for the family, seat-at-the-table for whales."},
    {id:"qatar_jet_deal", name:"747 gift ↔ Gulf deals", lane:"capture", r:14,
     note:"The ~$400M Qatari 747-8 'gift' landed while the administration carried Qatar trade, defence and the TikTok-jurisdiction file, and while the Trump Org runs the Simaisma project with Qatari Diar (documented and reported strands). Ethics counsel called accepting it unconstitutional; the gift proceeded anyway (documented legal debate)."},
    {id:"sec_drop_sweep", name:"SEC enforcement stand-down", lane:"capture", r:13,
     note:"The commission dropped or paused major crypto suits — Coinbase, Binance (in arbitration posture), OpenSea — while industry PACs spent record sums and the industry's own regulator-contacts rotated through the administration's crypto council (documented dismissals, reported coordination). The World Liberty inquiry never ripened (documented POGO records)."},
    {id:"fcc_bigdeals", name:"FCC as merger gatekeeper", lane:"capture", r:12,
     note:"Skydance-Paramount cleared after CBS paid $16M to settle the president's personal suit (documented); T-Mobile and other transactions benefited from agency goodwill gestures — approval leverage converted into settlement money and content-policy promises (documented sequence, reported linkage)."},
    {id:"antitrust_soft", name:"Antitrust posture softening", lane:"capture", r:12,
     note:"DOJ remedies in the Google search case landed lighter than the trial record suggested (reported); Meta and Apple's regulatory heat eased alongside inaugural gifts and Oval visits (documented timeline juxtaposition)."},
    {id:"crypto_council", name:"Digital-assets council access", lane:"capture", r:11,
     note:"The administration's crypto advisory structure seated industry executives drafting their own regulatory perimeter (documented composition) — the regulated writing the rules, with Sacks holding waived stakes on top."},
    {id:"vip_statecraft", name:"Access-as-product", lane:"capture", r:13,
     note:"The general form: mar-a-Lago memberships, coin tiers, inaugural packages, ballroom plaques, cabinet-adjacent dinners — priced gates to the presidency (documented pricing/reporting). Each vector monetises proximity; the ledger's connective tissue."},
    {id:"palantir_nobid", name:"Palantir's sole-source runway", lane:"capture", r:12,
     note:"Multi-agency platform awards extended by sole-source and urgent-justification exceptions as ICE and DoD programmes scaled (reported contract data); Thiel's proximity — co-founder on Dialog's list, Karp's White House visits — sits upstream (documented)."},
    {id:"border_contractors", name:"Border-tech contractor stack", lane:"capture", r:12,
     note:"Anduril, CACI, MVM and others scaled on no-bid or urgently-justified awards as the enforcement budget ballooned (reported procurement data); Homan's ICE booked the tents, the contractors booked the margins."},
    {id:"fdrlst_media_affinity", name:"Regulated-media affinity", lane:"capture", r:11,
     note:"Friendly outlets received access, interviews and endorsement while hostile ones faced licence rhetoric and exclusion (documented pattern). The reward/punish loop around the press is capture in kind, not cash."},
    {id:"tariff_exemptions", name:"Tariff exemption registry", lane:"capture", r:12,
     note:"Exemptions granted by personal dispensation — Apple, autos, Harley-adjacent niches — without published criteria (documented actions, reported discretion). A discretionary permission structure is itself a rent-market."}
  );

  LINKS.push(
    {s:"capture_hub", t:"faa_starlink", type:"money", grade:"reported", label:"No-bid swap onto a regulator's customer while his rockets need its licences"},
    {s:"faa_starlink", t:"heritage", type:"doctrine", grade:"documented", label:"'Run it like a business' — the Project 2025 philosophy preceding the award"},
    {s:"faa_starlink", t:"musk", type:"social", grade:"documented", label:"Musk in FAA briefings; SpaceX before the FAA"},
    {s:"capture_hub", t:"alligator_alcatraz", type:"money", grade:"reported", label:"Emergency no-bid detention build at premium per-beds"},
    {s:"alligator_alcatraz", t:"ice_expansion", type:"money", grade:"documented", label:"The detention surge's flagship site"},
    {s:"capture_hub", t:"ice_bed_markup", type:"money", grade:"reported", label:"Above-negotiated rates to donated-first operators"},
    {s:"ice_bed_markup", t:"geo_corecivic", type:"money", grade:"documented", label:"Principal beneficiaries"},
    {s:"capture_hub", t:"trump_dinner", type:"money", grade:"documented", label:"Coin-tier seats at the president's table"},
    {s:"trump_dinner", t:"trumpcoin", type:"money", grade:"documented", label:"The token whose price the dinner supported"},
    {s:"capture_hub", t:"qatar_jet_deal", type:"money", grade:"documented", label:"Gift in the window of overlapping Qatari files"},
    {s:"qatar_jet_deal", t:"qatarroyal", type:"money", grade:"documented", label:"The gift itself"},
    {s:"qatar_jet_deal", t:"qataridiar", type:"money", grade:"reported", label:"Simaisma project running in parallel"},
    {s:"capture_hub", t:"sec_drop_sweep", type:"legal", grade:"documented", label:"Enforcement stood down as money flowed in"},
    {s:"sec_drop_sweep", t:"sec_wlf", type:"legal", grade:"documented", label:"The inquiry that never became a case"},
    {s:"sec_drop_sweep", t:"crypto_industry", type:"money", grade:"documented", label:"Record PAC spend across the same cycle"},
    {s:"sec_drop_sweep", t:"binance", type:"legal", grade:"reported", label:"Binance posture eased alongside USD1 flows"},
    {s:"sec_drop_sweep", t:"usd1", type:"money", grade:"reported", label:"The family coin's $2B placement as context"},
    {s:"capture_hub", t:"fcc_bigdeals", type:"legal", grade:"documented", label:"Merger approvals priced in settlements and content concessions"},
    {s:"fcc_bigdeals", t:"dellison", type:"money", grade:"documented", label:"Skydance clearance after the CBS payment"},
    {s:"fcc_bigdeals", t:"media_bargains", type:"legal", grade:"documented", label:"The settlement ledger's agency side"},
    {s:"capture_hub", t:"antitrust_soft", type:"legal", grade:"reported", label:"Softer remedies after softer gifts"},
    {s:"antitrust_soft", t:"google", type:"legal", grade:"reported", label:"The search-case remedy gap"},
    {s:"capture_hub", t:"crypto_council", type:"social", grade:"documented", label:"Industry writes its own perimeter"},
    {s:"crypto_council", t:"sacks", type:"social", grade:"documented", label:"The waivered czar convening it"},
    {s:"capture_hub", t:"vip_statecraft", type:"money", grade:"documented", label:"Priced proximity across all vectors"},
    {s:"vip_statecraft", t:"inaugural", type:"money", grade:"documented", label:"The $239M package tier"},
    {s:"vip_statecraft", t:"ballroom", type:"money", grade:"documented", label:"The plaque tier"},
    {s:"vip_statecraft", t:"trump_dinner", type:"money", grade:"documented", label:"The coin tier"},
    {s:"capture_hub", t:"palantir_nobid", type:"money", grade:"reported", label:"Sole-source runway on the enforcement platforms"},
    {s:"palantir_nobid", t:"palantir_contracts", type:"money", grade:"documented", label:"Same contracts, procurement-posture view"},
    {s:"palantir_nobid", t:"thiel", type:"social", grade:"documented", label:"Proximity upstream of the awards"},
    {s:"capture_hub", t:"border_contractors", type:"money", grade:"reported", label:"Urgent-justification awards as the norm"},
    {s:"border_contractors", t:"anduril", type:"money", grade:"reported", label:"Border-tech scale-up"},
    {s:"border_contractors", t:"ice_expansion", type:"money", grade:"documented", label:"The budget that books them"},
    {s:"capture_hub", t:"fdrlst_media_affinity", type:"social", grade:"documented", label:"Access for loyalty, exclusion for doubt"},
    {s:"fdrlst_media_affinity", t:"presshostile", type:"social", grade:"documented", label:"The punitive half of the loop"},
    {s:"capture_hub", t:"tariff_exemptions", type:"money", grade:"documented", label:"Discretionary permission structure"},
    {s:"tariff_exemptions", t:"apple", type:"money", grade:"documented", label:"The flagship exemption"},
    {s:"tariff_exemptions", t:"auto_bailout_tariffs", type:"money", grade:"documented", label:"The auto carve-outs"}
  );
  /* ============ end ADDENDUM v12 ============ */

  /* ============ ADDENDUM v13 — GULF STATECRAFT LEDGER ==================== */
  /* The MBS / Kushner / Trump / contractor / lobbying circuits in detail. */
  /* Grades: documented (on the record), reported (credible allegation),  */
  /* alleged (single source).                                             */

  LANES.gulfdeep = {label:"GULF STATECRAFT", color:"#06b6d4", ax:0.92, ay:0.22};

  NODES.push(
    {id:"gulfdeep_hub", name:"Gulf ledger", lane:"gulfdeep", r:16,
     note:"Summary node: the Gulf money system as it runs through the second Trump term. Sovereign funds are the substrate; Trump-branded real estate, Kushner's Affinity, crypto rails and defence contracts are the pipes; lobbying firms and FARA registrations are the lubricant."},
    {id:"newpga", name:"PGA / LIV merger (NewCo)", lane:"gulfdeep", r:12,
     note:"The 2023 framework agreement to fuse the PGA Tour with PIF's LIV Golf; PIF governor Al-Rumayyan slated to chair the combined entity (documented framework). Deal stalled in negotiation, leaving the sport's governance hostage to sovereign-fund timing (reported status)."},
    {id:"diriyah_gate", name:"Diriyah Gate / New Murabba", lane:"gulfdeep", r:12,
     note:"MBS's mega-developments — Diriyah outside Riyadh and the Mukaab cube of New Murabba — both with Trump Org partnership strands via Dar Global/PIF structures (documented partnerships). The giga-project economy is the customer paying the family's fees."},
    {id:"qatarewq", name:"Qatar's AI & education bets", lane:"gulfdeep", r:11,
     note:"Qatar Investment Authority's AI positioning (Quantum Computing Inc. and related deals), Education City partnerships and the $1.2T economic pledge Trump cited in the May 2025 visit (documented announcements, reported substance)."},
    {id:"saudicomputeco", name:"HUMAIN (Saudi AI company)", lane:"gulfdeep", r:12,
     note:"PIF-backed AI company launched 2025; the crown prince's AI flagship, announced at the Saudi-US investment forum alongside Nvidia, AMD and AWS commitments (documented launch and partnership disclosures). A state-owned AI champion buying US chips with state money — the policy problem in one corporate form."},
    {id:"f35_package", name:"F-35 / defence packages", lane:"gulfdeep", r:13,
     note:"The May 2025 Gulf tour: $142B Saudi arms 'framework' announced (documented announcement, reported vagueness); F-35 approval for Saudi Arabia moved forward (reported); Lockheed, RTX, GD and Boeing all positioned. Trump Org has no role here — this is the classic defence-industry channel, freshly oiled."},
    {id:"abraham_accords2", name:"Normalization diplomacy", lane:"gulfdeep", r:12,
     note:"Saudi-normalization diplomacy in exchange for defence treaty and chip access; Trump pressured Netanyahu to move (reported, 2025-26); the Gaza endgame's diplomatic geometry is hostage to the package (documented statements)."},
    {id:"tamkeen_postpres", name:"Post-presidency consulting market", lane:"gulfdeep", r:11,
     note:"The wait-your-turn market: Gulf sovereigns retain former US officials at retainers through boutique firms; Jared, Steve Mnuchin, and a long bipartisan list monetised access this way post-office (documented examples across administrations). The second-term version starts earlier."},
    {id:"kushner_returns", name:"Affinity's exit economics", lane:"gulfdeep", r:12,
     note:"Senate Finance and CNN reporting: hundreds of millions returned to Affinity from the Phoenix/Elbit position alone; fees totalled $112M+ since 2021; no meaningful LP profit distribution as of mid-2026 (documented letters, reported figures). The fund's returns live mostly in management fees and future optionality."},
    {id:"priv_credit_gulf", name:"Gulf private-credit expansion", lane:"gulfdeep", r:11,
     note:"Sovereign funds' growing allocation to private credit, including stakes in the very funds feeding the AI data-centre buildout (documented allocations) — the capital stack behind 'sovereign AI'."},
    {id:"mbs_internal", name:"MBS consolidation record", lane:"gulfdeep", r:13,
     note:"The Ritz-Carlton purge (2017), Khashoggi's murder (2018, US intelligence assessed MBS approved it — documented Biden-era report), the parental-rights and activists imprisonments — the domestic record alongside the modernisation image (documented)."},
    {id:"khashoggi", name:"Jamal Khashoggi", lane:"gulfdeep", r:11,
     note:"Washington Post columnist murdered in the Istanbul consulate in October 2018; UN special rapporteur and US intelligence assessment point to MBS's approval (documented findings). The case that made 'Saudi reform' a moral test Washington chose to fail (opinion context, reported framing)."},
    {id:"brian_ballard_k", name:"Ballard / Gulf lobbying overlap", lane:"gulfdeep", r:11,
     note:"Brian Ballard's firm registered for Saudi-adjacent and Qatari principals while its principal hosted Trump fundraisers (documented FARA registrations) — the same access shop selling both directions."},
    {id:"wilmerhale_gulf", name:"Regulatory/PR envelope for Gulf deals", lane:"gulfdeep", r:10,
     note:"Law firms and PR shops papering Gulf transactions — CFIUS reviews, FARA filings, sanctions opinions (documented role categories). The professional-services layer makes the deals legally habitable."},
    {id:"bessent_swf", name:"Treasury & SWF interfaces", lane:"gulfdeep", r:11,
     note:"Bessent's Treasury manages the CFIUS, sanctions and financial-diplomacy plumbing through which Gulf money moves; his Dialog presence and Wall Street roots colour the interface (documented role, reported access patterns)."},
    {id:"trump_golf_gulf", name:"Trump golf properties in Gulf", lane:"gulfdeep", r:11,
     note:"Trump International Golf Club Dubai, the Oman project announced 2025, Qatar's Simaisma course — revenue-bearing assets owned during the term (documented projects), each needing local partners inside Gulf power networks."},
    {id:"doffay_hotel", name:"Doha / Dubai property & hotel footprint", lane:"gulfdeep", r:10,
     note:"The Trump-brand hotel and tower footprint in the two Gulf capitals most relevant to US policy files (documented deals) — presence, not necessarily impropriety, but the map's point is the overlap."},
    {id:"sovereign_gift_ledger", name:"Sovereign-gift ledger", lane:"gulfdeep", r:12,
     note:"The consolidated pattern: Qatari 747, UAE chip framework, Saudi pledges, Qatar's 2025-26 engagement gifts, inaugural-era sovereign-adjacent donations via US subsidiaries (documented items, reported linkages). Gifts to the person or family, not the state — the constitutional problem in the Emoluments clauses (documented legal debate)."}
  );

  LINKS.push(
    {s:"gulfdeep_hub", t:"saudicomputeco", type:"money", grade:"documented", label:"State-owned AI flagship buying US compute"},
    {s:"saudicomputeco", t:"nvidia", type:"money", grade:"documented", label:"Nvidia / AMD / AWS partnership announcements"},
    {s:"saudicomputeco", t:"chips", type:"money", grade:"reported", label:"The export-control file that makes it possible"},
    {s:"saudicomputeco", t:"mbs", type:"appoint", grade:"documented", label:"PIF-backed; the crown prince's project"},
    {s:"gulfdeep_hub", t:"f35_package", type:"money", grade:"documented", label:"The $142B 'framework' announced on the tour"},
    {s:"f35_package", t:"defense_primes", type:"money", grade:"documented", label:"Lockheed / RTX / GD / Boeing positioned"},
    {s:"f35_package", t:"mbs", type:"money", grade:"documented", label:"The Saudi purchase agreement strand"},
    {s:"gulfdeep_hub", t:"abraham_accords2", type:"legal", grade:"reported", label:"Normalization traded for treaty and chips"},
    {s:"abraham_accords2", t:"netanyahu", type:"social", grade:"reported", label:"Trump pressure on Netanyahu to move"},
    {s:"gulfdeep_hub", t:"newpga", type:"money", grade:"documented", label:"Sport governance fused with the fund"},
    {s:"newpga", t:"rumayyan", type:"appoint", grade:"documented", label:"Slated to chair the combined entity"},
    {s:"newpga", t:"livgolf", type:"money", grade:"documented", label:"The PIF side of the merger"},
    {s:"gulfdeep_hub", t:"diriyah_gate", type:"money", grade:"documented", label:"Giga-project economy as the family's customer"},
    {s:"diriyah_gate", t:"darGlobal", type:"money", grade:"documented", label:"Trump Org partnership strands via Dar Global"},
    {s:"diriyah_gate", t:"trumporg", type:"money", grade:"documented", label:"Brand fees on Gulf towers"},
    {s:"gulfdeep_hub", t:"qatarewq", type:"money", grade:"reported", label:"The $1.2T economic pledge of the 2025 visit"},
    {s:"qatarewq", t:"qia", type:"money", grade:"documented", label:"QIA's AI positioning"},
    {s:"gulfdeep_hub", t:"kushner_returns", type:"money", grade:"documented", label:"Fees-up, profits-down economics"},
    {s:"kushner_returns", t:"kushner_coi", type:"money", grade:"documented", label:"The COI-ledger's Gulf spokes"},
    {s:"kushner_returns", t:"phoenix", type:"money", grade:"documented", label:"The Elbit-heavy position cashed out"},
    {s:"gulfdeep_hub", t:"priv_credit_gulf", type:"money", grade:"documented", label:"Sovereign capital feeding the AI build"},
    {s:"priv_credit_gulf", t:"grid_ai", type:"money", grade:"documented", label:"The data-centre capital stack"},
    {s:"gulfdeep_hub", t:"mbs_internal", type:"legal", grade:"documented", label:"The domestic-consolidation record"},
    {s:"mbs_internal", t:"khashoggi", type:"legal", grade:"documented", label:"The assassination he is assessed to have approved"},
    {s:"khashoggi", t:"mbs", type:"legal", grade:"documented", label:"US intelligence's assessment"},
    {s:"khashoggi", t:"trump", type:"social", grade:"documented", label:"Trump's 'we do business with Saudi Arabia' posture"},
    {s:"gulfdeep_hub", t:"brian_ballard_k", type:"money", grade:"documented", label:"The same access shop, both directions"},
    {s:"brian_ballard_k", t:"ballard", type:"social", grade:"documented", label:"The firm's Gulf-facing registrations"},
    {s:"brian_ballard_k", t:"qorvis", type:"money", grade:"documented", label:"The parallel Saudi-PR apparatus"},
    {s:"gulfdeep_hub", t:"wilmerhale_gulf", type:"social", grade:"documented", label:"The professional-services envelope"},
    {s:"gulfdeep_hub", t:"bessent_swf", type:"social", grade:"documented", label:"Treasury's regulatory plumbing"},
    {s:"bessent_swf", t:"bessent", type:"social", grade:"documented", label:"Same person; Dialog presence"},
    {s:"gulfdeep_hub", t:"trump_golf_gulf", type:"money", grade:"documented", label:"Revenue-bearing brand assets during the term"},
    {s:"trump_golf_gulf", t:"trumporg", type:"money", grade:"documented", label:"The golf-asset revenue line"},
    {s:"trump_golf_gulf", t:"sajwani", type:"money", grade:"documented", label:"The Dubai club partner"},
    {s:"gulfdeep_hub", t:"doffay_hotel", type:"money", grade:"documented", label:"The Doha / Dubai footprint"},
    {s:"doffay_hotel", t:"qataridiar", type:"money", grade:"reported", label:"Qatari partnership context"},
    {s:"gulfdeep_hub", t:"sovereign_gift_ledger", type:"money", grade:"documented", label:"Gifts to the person, not the state"},
    {s:"sovereign_gift_ledger", t:"qatar_jet_deal", type:"money", grade:"documented", label:"The 747 as the flagship item"},
    {s:"sovereign_gift_ledger", t:"capture_hub", type:"money", grade:"documented", label:"Feeds the quid-pro-quo ledger directly"},
    {s:"gulfdeep_hub", t:"tamkeen_postpres", type:"social", grade:"documented", label:"The post-office monetisation pipeline"},
    {s:"tamkeen_postpres", t:"kushner", type:"social", grade:"documented", label:"Jared as the exemplar case"},
    {s:"tamkeen_postpres", t:"affinity", type:"money", grade:"documented", label:"The fund as the post-office vehicle"}
  );
  /* ============ end ADDENDUM v13 ============ */

  /* ============ ADDENDUM v14 — IMMIGRATION-INDUSTRIAL COMPLEX ============= */
  /* The enforcement economy: contractors, facilities, transport, tech,  */
  /* legal apparatus, and the resistance. Grades as throughout.           */

  LANES.immig = {label:"IMMIGRATION ECONOMY", color:"#dc2626", ax:0.92, ay:0.72};

  NODES.push(
    {id:"immig_hub", name:"Enforcement economy ledger", lane:"immig", r:16,
     note:"Summary node: the immigration enforcement system as an industry. Budget, contractors, facilities, transport, surveillance tech, legal process and the resistance — with the political money and capture patterns cross-referenced to the capture ledger."},
    {id:"ice_budget", name:"ICE/DHS budget surge", lane:"immig", r:14,
     note:"The 2025 reconciliation bill ('One Big Beautiful Bill') set ICE enforcement funding at roughly $45-75B/year scale depending on accounting — more than most nations' militaries (documented appropriations). The largest single domestic-security expansion in US history."},
    {id:"detention_capacity", name:"Detention build-out target", lane:"immig", r:13,
     note:"Planning for 100,000+ detention beds (reported target, documented planning documents) versus ~40k before the term; the build-out via private operators plus tent cities, Costa-containers and county-jail buyouts (documented contracts)."},
    {id:"deport_flights", name:"Deportation-flight logistics", lane:"immig", r:12,
     note:"ICE Air Operations plus charter contractors (GlobalX, iAero, CSI Aviation) running removal flights at ~$10k+/seat rates (documented procurement data, reporting); military aircraft diverted for some legs (documented, 2025)."},
    {id:"globalx", name:"GlobalX Airways", lane:"immig", r:10,
     note:"Charter airline whose planes carry most removal flights; hacked in 2025 by activists who leaked flight manifests and customer data (documented incident) — naming individual deportees in a public accountability gesture (controversial method, documented reaction)."},
    {id:"csi_aviation", name:"CSI Aviation", lane:"immig", r:10,
     note:"One of the largest ICE air-transport brokers; GSA-awarded contracts criticized for sole-source extensions (documented procurement challenges)."},
    {id:"yfz_tent", name:"Tent-city / container facilities", lane:"immig", r:11,
     note:"The rapid-build genre: Alligator Alcatraz (FL), 'Cornbiscuit' and Texas border-tent expansions — fabric structures at premium nightly rates via emergency procurement (documented reporting)."},
    {id:"corecivic_geo_expand", name:"CoreCivic / GEO expansion contracts", lane:"immig", r:12,
     note:"Both operators re-signed multi-year ICE deals at higher rates as capacity scaled (documented filings); both donated to Trump committees and both lobbied against oversight bills (documented filings/reporting)."},
    {id:"private_prison_stock", name:"Private-prison stock rally", lane:"immig", r:11,
     note:"GEO and CoreCivic share prices multiplied on the funding news (documented market data, 2025-26) — the market pricing the enforcement regime as an asset class."},
    {id:"cca_lobbyist", name:"Prison-industry lobbying", lane:"immig", r:10,
     note:"CoreCivic and GEO's federal lobbying expenditures hit records in 2025 (documented lobbying disclosures) — the industry paying to shape the demand curve it sells into."},
    {id:"mvm_caci", name:"MVM / CACI transport & support", lane:"immig", r:10,
     note:"Contractors doing detainee transport and IT support scaled on urgent-justification awards (documented/reported contract extensions)."},
    {id:"the_doge_facilities", name:"Camp 57 / vague-designation facilities", lane:"immig", r:10,
     note:"Sites opened with opaque naming and minimal public information (reported sourcing difficulties) — a transparency vacuum inside the build-out."},
    {id:"child_detention", name:"Child detention & family separation 2.0", lane:"immig", r:13,
     note:"The administration revived family-detention pilots and removed protections limiting child detention duration (documented 2025 policy shifts); Unaccompanied Children Program cuts left minors in limbo (documented reporting)."},
    {id:"shiloh_tractor", name:"Shiloh: the shelter-cost scandal", lane:"immig", r:10,
     note:"Nonprofit shelter operators in the unaccompanied-minor system faced funding cuts and audits targeting the network's capacity (documented, 2025) — capacity destroyed at the exact moment need rose."},
    {id:"forensic_medical", name:"Medical neglect record", lane:"immig", r:12,
     note:"Deaths in custody rose in 2025-26 with documented neglect allegations across facilities (reported, advocacy and press documentation); ICE medical-staffing ratios fell as capacity scaled (reported)."},
    {id:"worksites_raids", name:"Worksite raids & labor harm", lane:"immig", r:12,
     note:"Agri-food and construction raids returned at scale — Florida's Operation Tidal Wave and similar (documented operations) — with documented labor shortages, food-price pressure and employer complaints (reported economic effects)."},
    {id:"citizen_caught", name:"US citizens detained", lane:"immig", r:12,
     note:"Documented cases of US citizens — including veterans and children — caught in sweeps and held (reported, 2025-26 cases) — quota-driven collateral capture."},
    {id:"quota_regime", name:"Arrest quotas", lane:"immig", r:12,
     note:"ICE field offices assigned numeric arrest targets (documented reporting, 2025) — the metric-driven regime driving collateral arrests and quality-of-evidence declines (reported pattern)."},
    {id:"legal_rep_cut", name:"Legal-representation cuts", lane:"immig", r:11,
     note:"Funding for the ACIS legal-orientation program terminated (documented, 2025); immigration-court backlogs compounded (documented statistics)."},
    {id:"courts_backlog", name:"Immigration-court backlog", lane:"immig", r:11,
     note:"Case counts surpassed 4 million pending (documented) while judge hiring froze and quotas replaced due process pacing (reported)."},
    {id:"denatural_task", name:"Denaturalization task force", lane:"immig", r:11,
     note:"DOJ unit revived to strip citizenship from naturalized Americans (documented re-launch, 2025) — the legal frontier of the enforcement state."},
    {id:"cod_reservation", name:"CBP One / asylum shutdown", lane:"immig", r:12,
     note:"The CBP One app cancelled day-one, stranding scheduled asylum seekers (documented); asylum eligibility narrowed by proclamation (documented legal action); legal scholars characterized elements as de facto asylum bans (reported assessment)."},
    {id:"sanctuary_federal", name:"Sanctuary-jurisdiction crackdowns", lane:"immig", r:11,
     note:"Federal grants cut, officials sued and DOJ threatened local leaders over non-cooperation policies (documented actions, 2025) — the federalism fight running hot."},
    {id:"resistance_immig", name:"Resistance infrastructure", lane:"immig", r:13,
     note:"The counter-map: rapid-response hotlines, legal-defense funds, sanctuary networks, union defenses of members caught in raids, and state-level protections — with documented wins (master-calendar delays, facility closures by public pressure) and documented limits (documented outcomes)."},
    {id:"maricopa_legacy", name:"287(g) expansion", lane:"immig", r:11,
     note:"The 287(g) deputation program — local police acting as ICE agents — expanded to record participation (documented program statistics), reviving the Maricopa-County-era model nationally."}
  );

  LINKS.push(
    {s:"immig_hub", t:"ice_budget", type:"money", grade:"documented", label:"The appropriations engine"},
    {s:"ice_budget", t:"detention_capacity", type:"money", grade:"documented", label:"Budget funds the build-out"},
    {s:"ice_budget", t:"johnson", type:"legal", grade:"documented", label:"Speaker's chamber passed the reconciliation bill"},
    {s:"ice_budget", t:"noem", type:"appoint", grade:"documented", label:"DHS spends it"},
    {s:"immig_hub", t:"detention_capacity", type:"money", grade:"documented", label:"Capacity the industry sells into"},
    {s:"detention_capacity", t:"yfz_tent", type:"money", grade:"documented", label:"Tent-city genre sites"},
    {s:"detention_capacity", t:"corecivic_geo_expand", type:"money", grade:"documented", label:"The private operators absorbing demand"},
    {s:"corecivic_geo_expand", t:"private_prison_stock", type:"money", grade:"documented", label:"The market pricing the regime"},
    {s:"corecivic_geo_expand", t:"cca_lobbyist", type:"money", grade:"documented", label:"Lobbying to shape the demand curve"},
    {s:"corecivic_geo_expand", t:"geo_corecivic", type:"money", grade:"documented", label:"Same operators, paramilitary lane's view"},
    {s:"corecivic_geo_expand", t:"ice_bed_markup", type:"money", grade:"reported", label:"The capture-ledger's rate overpayment spoke"},
    {s:"immig_hub", t:"deport_flights", type:"money", grade:"documented", label:"Air-removal logistics"},
    {s:"deport_flights", t:"globalx", type:"money", grade:"documented", label:"Principal charter carrier"},
    {s:"deport_flights", t:"csi_aviation", type:"money", grade:"documented", label:"Transport broker"},
    {s:"deport_flights", t:"thirdcountry", type:"legal", grade:"documented", label:"Third-country removal flights"},
    {s:"immig_hub", t:"mvm_caci", type:"money", grade:"reported", label:"Urgent-justification contractors"},
    {s:"mvm_caci", t:"border_contractors", type:"money", grade:"reported", label:"Same procurement posture"},
    {s:"immig_hub", t:"the_doge_facilities", type:"legal", grade:"reported", label:"Transparency vacuum sites"},
    {s:"immig_hub", t:"child_detention", type:"legal", grade:"documented", label:"Family-detention revival"},
    {s:"child_detention", t:"shiloh_tractor", type:"money", grade:"documented", label:"Shelter-network cuts amid rising need"},
    {s:"immig_hub", t:"forensic_medical", type:"legal", grade:"reported", label:"Deaths-in-custody pattern"},
    {s:"forensic_medical", t:"detention_capacity", type:"money", grade:"reported", label:"Capacity scaling past medical staffing"},
    {s:"immig_hub", t:"worksites_raids", type:"legal", grade:"documented", label:"Worksite enforcement at scale"},
    {s:"worksites_raids", t:"quota_regime", type:"legal", grade:"reported", label:"Quotas drive the sweep tactics"},
    {s:"worksites_raids", t:"citizen_caught", type:"legal", grade:"reported", label:"Citizens as collateral"},
    {s:"quota_regime", t:"homan", type:"appoint", grade:"documented", label:"The czar's metric regime"},
    {s:"quota_regime", t:"stephenmiller", type:"appoint", grade:"documented", label:"The architect's targets"},
    {s:"immig_hub", t:"legal_rep_cut", type:"legal", grade:"documented", label:"Due-process resource cuts"},
    {s:"legal_rep_cut", t:"courts_backlog", type:"legal", grade:"documented", label:"Backlog compounds"},
    {s:"immig_hub", t:"denatural_task", type:"legal", grade:"documented", label:"Citizenship-stripping frontier"},
    {s:"immig_hub", t:"cod_reservation", type:"legal", grade:"documented", label:"Asylum-shutdown mechanics"},
    {s:"immig_hub", t:"sanctuary_federal", type:"legal", grade:"documented", label:"The federalism fight"},
    {s:"immig_hub", t:"maricopa_legacy", type:"appoint", grade:"documented", label:"Local-police deputation expansion"},
    {s:"immig_hub", t:"resistance_immig", type:"social", grade:"documented", label:"The counter-map"},
    {s:"resistance_immig", t:"sanctuary_federal", type:"legal", grade:"documented", label:"States defending sanctuary policies"},
    {s:"immig_hub", t:"alligator_alcatraz", type:"money", grade:"documented", label:"The capture-ledger's flagship site from here"},
    {s:"ice_expansion", t:"immig_hub", type:"money", grade:"documented", label:"Same economy, erosion lane's view"},
    {s:"palantir_nobid", t:"immig_hub", type:"money", grade:"reported", label:"Enforcement-software procurement context"}
  );
  /* ============ end ADDENDUM v14 ============ */

  /* ============ ADDENDUM v15 — THE CLOSED LOOP: LINEAGE, SEQUENCE, REALITY = */
  /* User directive: negative mechanisms only; follow the money-loop.     */
  /* Three additions: (1) historical lineage of each mechanism,           */
  /* (2) epistemic production engine, (3) sequence ledger — what came     */
  /* first, the favor or the payment.                                     */

  LANES.lineage = {label:"LINEAGE / PRECEDENT", color:"#78350f", ax:0.24, ay:0.04};
  LANES.epist   = {label:"REALITY PRODUCTION",   color:"#7c2d12", ax:0.14, ay:0.30};
  LANES.seq     = {label:"SEQUENCE LEDGER",      color:"#991b1b", ax:0.96, ay:0.90};

  NODES.push(
    /* --- LINEAGE: the mechanisms are old --- */
    {id:"lineage_hub", name:"Mechanism lineage", lane:"lineage", r:15,
     note:"Summary node: every mechanism on this map has an American precedent. Mapping the lineage distinguishes inherited rot from genuine innovation — and shows which parts are actually new. The new parts are mostly the personal-monetisation and speed layers."},
    {id:"business_plot", name:"Business Plot (1934)", lane:"lineage", r:11,
     note:"Documented congressional McCormack-Dickstein investigation: Wall Street interests approached Smedley Butler to lead a fascist veterans' march on Washington. Suppressed, but the committee found evidence credible (documented record). The original 'capital enlists a strongman' blueprint."},
    {id:"mccarthy", name:"McCarthy machinery", lane:"lineage", r:12,
     note:"Loyalty oaths, blacklists, enemies lists, congressional committees as weaponised investigation — Roy Cohn's template (documented). Cohn trained Trump directly (documented mentorship) — the lineage is literally personal."},
    {id:"cohns_rule", name:"Cohn's rules", lane:"lineage", r:12,
     note:"Roy Cohn's documented operating principles: never settle, counter-sue, attack the judge, declare victory, never admit loss. Every defamation suit, judge-attack and capitulation-extraction on this map runs on these rules (documented biography/reporting)."},
    {id:"nixon_enemies", name:"Nixon's enemies list", lane:"lineage", r:11,
     note:"The documented White House enemies list and IRS-audit weaponisation of 1971-74 (documented record). The retribution lane's direct precedent — including the plumbing (IRS, DOJ) being reused the same way."},
    {id:"coinTELPRO", name:"COINTELPRO", lane:"lineage", r:11,
     note:"FBI's documented program of surveillance, infiltration and disruption of civil-rights and antiwar movements (documented Church Committee findings). Precedent for treating domestic political movements as threats to be managed by secret police methods."},
    {id:"operation_mockingbird", name:"Media persuasion programs", lane:"lineage", r:10,
     note:"CIA's documented postwar press-influence operations (Church Committee documented the program) — precedent for state-media symbiosis. Today's version is domestic and openly partisan (reported contrast)."},
    {id:"gilded_patronage", name:"Gilded Age patronage", lane:"lineage", r:11,
     note:"The spoils system of the 1800s — offices traded for loyalty, customhouses as party banks — ended by the Pendleton Act (documented history). Schedule F is its reversal (documented proposals): the clock restarted."},
    {id:"orange_county_ring", name:"Orange County 'ring' (1930s)", lane:"lineage", r:10,
     note:"The documented California oil-money political machine that ran local officials and suppressed labour via vigilante and police auxiliaries (documented historiography). Precedent for today's oil-funded state capture (Dunn/Wilks lineage)."},
    {id:"scalia_unitary", name:"Unitary-executive genealogy", lane:"lineage", r:11,
     note:"Meese-era DOJ (1980s) formalised the theory; Cheney's vice-presidency tested it post-9/11; the Federalist Society institutionalised it (documented legal history). Trump's version is the third iteration — faster and less checked."},
    {id:"private_prison_lineage", name:"Private-prison lineage", lane:"lineage", r:11,
     note:"Contracts-for-slavery in Reconstruction-era southern states (documented historiography), CCA founded 1983 on the same logic (documented), GEO/CoreCivic the inheritors (documented). The industry has always priced human bodies."},
    {id:"banana_republic_lineage", name:"Banana-republic playbook", lane:"lineage", r:11,
     note:"United Fruit's documented 1950s Guatemala operation — lobbying, media cultivation, regime pressure (documented CIA/Church record). The Gulf-statecraft lane's ancestors: sovereign capital capturing policy through the private sector."},

    /* --- EPISTEMIC: the reality factory --- */
    {id:"epist_hub", name:"Reality-production engine", lane:"epist", r:15,
     note:"Summary node: how the movement's factual universe is manufactured. Anger as raw material, social platforms as reactor, money as catalyst, mainstream capitulation as exhaust valve. The output is a population that cannot agree on what is true — which is itself a governance tool."},
    {id:"libsoftiktok", name:"Libs of TikTok / agitation accounts", lane:"epist", r:12,
     note:"The target-painting operation: accounts that surface individuals, schools and hospitals for mass harassment campaigns (documented pattern, multiple reported doxxings). Funding sources traced to right-wing foundations (reported). The bridge between online outrage and real-world harm."},
    {id:"rufo_method", name:"Rufo's explicit method", lane:"epist", r:13,
     note:"He wrote it down: hijack a neutral-sounding term ('critical race theory'), attach it to visceral images, and drive it into elite discourse until policy follows (documented tweets/writings, 2021). The anti-DEI executive orders are the direct output (documented)."},
    {id:"bannon_flood", name:"'Flood the zone'", lane:"epist", r:12,
     note:"Bannon's stated strategy: overwhelm the media's attention economy so accountability never catches up (documented interview). Each scandal is a fog; the ledger nodes on this map are an attempt to see through it."},
    {id:"ai_slop_elections", name:"AI slop in campaigns", lane:"epist", r:12,
     note:"Documented AI-generated images, voices and fake headlines flooding 2024-26 elections (documented reporting); the Paul Pelosi attack-video fabrications, AI Trump-endorsement scams, synthetic constituents (documented examples). Cheap fabrication industrialised."},
    {id:"platform_alignment", name:"Platform realignment", lane:"epist", r:13,
     note:"X/Musk's algorithmic tilts toward the right (documented researcher findings), Meta ending fact-checking and hiring a Republican operative as policy chief (documented, Jan 2025), TikTok's owner-dependent posture (documented deal context). The information commons tilted by owners' incentives."},
    {id:"fake_local_news", name:"Pink-slime local networks", lane:"epist", r:12,
     note:"Metric Media and similar networks' thousands of algorithmically-generated fake local news sites pushing partisan messaging (documented Columbia Journalism Review reporting) — filling the local-news vacuum with astroturf."},
    {id:"church_broadcast", name:"Pulpit-to-phone pipeline", lane:"epist", r:11,
     note:"Documented sermons circulated as political mobilisation content; texts, apps and streaming ministries converting congregation into voters (documented reporting). The faith lane's epistemic arm."},
    {id:"sci_rejection", name:"Scientific-reality rejection", lane:"epist", r:12,
     note:"The manufactured doubt playbook applied to vaccines, climate and election administration (documented funding trails from tobacco-climate predecessor networks). Health lane's epistemic engine."},

    /* --- SEQUENCE: what came first, the money or the act --- */
    {id:"seq_hub", name:"Sequence ledger", lane:"seq", r:15,
     note:"Summary node: the ordering of paired transactions. Money-before-act looks like purchase; act-before-money looks like reward. Both sustain the loop; the distinction governs which law applies (bribery statutes vs. emoluments vs. nothing)."},
    {id:"seq_pre", name:"Money-first sequences", lane:"seq", r:13,
     note:"Payment precedes government act: Qatari 747 offer (spring 2025) before Qatar trade/treaty files advanced; crypto-industry PAC spend (2024) before SEC stand-down (2025); GEO/CoreCivic donations before ICE budget windfall; inaugural $1M club before tariff carve-outs; NVIDIA/HUMAIN partnership announcements before export-framework easing (documented ordering, public timelines)."},
    {id:"seq_post", name:"Reward-after sequences", lane:"seq", r:13,
     note:"Government act precedes private gain: Cantor's Nvidia holdings grew as export decisions went Lutnick's way; Trump-family crypto income spiked on regulatory news days; the ballroom donor letters followed enforcement cancellations; Kremlev's wedding spend followed his sanction-free US treatment; media settlements followed merger approvals — reversed-causation readings of the same data (documented timelines, alternative-inference caveats)."},
    {id:"seq_both", name:"Coincident sequences", lane:"seq", r:12,
     note:"Simultaneous exchange: White House dinner scheduled same week as $TRUMP whale-wallet accumulation (documented on-chain timing); Dialog retreat timing with policy-adjacent speeches by attendees (documented); Scott Bessent's Treasury actions and Wall Street positioning (reported proximity)."},
    {id:"loop_closure", name:"Loop closure mechanism", lane:"seq", r:14,
     note:"The meta-mechanism: every cycle tilts the rules further (judges, staffing, election machinery), making the next cycle's extraction easier and its detection harder. That is the map's central finding: the feedback loop is the system."},
    {id:"enforcement_gap_node", name:"No-referee gap", lane:"seq", r:13,
     note:"Why the loop closes: campaign-finance law doesn't cover gifts to family/personal crypto; emoluments clauses lack enforcement mechanism; SCOTUS immunity ruling shrinks personal liability; DOJ won't investigate itself; Congress's purse powers require majorities. Every legal off-ramp has been structurally removed or captured (documented legal architecture)."}
  );

  LINKS.push(
    /* lineage wiring */
    {s:"lineage_hub", t:"cohns_rule", type:"doctrine", grade:"documented", label:"Cohn's rules govern the litigation posture"},
    {s:"cohns_rule", t:"trump", type:"social", grade:"documented", label:"Cohn was Trump's personal mentor"},
    {s:"cohns_rule", t:"defamation_suits", type:"legal", grade:"documented", label:"The suits follow the rules directly"},
    {s:"mccarthy", t:"cohns_rule", type:"social", grade:"documented", label:"Cohn was McCarthy's counsel first"},
    {s:"mccarthy", t:"loyaltylists", type:"doctrine", grade:"documented", label:"Enemies-list lineage"},
    {s:"nixon_enemies", t:"retribution", type:"doctrine", grade:"documented", label:"Same plumbing, same targets logic"},
    {s:"nixon_enemies", t:"doj_politicised", type:"legal", grade:"documented", label:"Weaponised-agency precedent"},
    {s:"coinTELPRO", t:"domesticdeploy", type:"doctrine", grade:"documented", label:"Domestic-surveillance precedent"},
    {s:"operation_mockingbird", t:"presshostile", type:"doctrine", grade:"reported", label:"The media-management lineage"},
    {s:"gilded_patronage", t:"schedulef", type:"doctrine", grade:"documented", label:"Spoils system's revival"},
    {s:"orange_county_ring", t:"dunn_wilks", type:"money", grade:"documented", label:"Oil-machine lineage continues"},
    {s:"scalia_unitary", t:"unitary", type:"doctrine", grade:"documented", label:"Third iteration of the theory"},
    {s:"private_prison_lineage", t:"geo_corecivic", type:"money", grade:"documented", label:"The industry's modern form"},
    {s:"banana_republic_lineage", t:"gulfdeep_hub", type:"money", grade:"reported", label:"Capital-capturing-policy lineage"},
    {s:"business_plot", t:"trump", type:"doctrine", grade:"reported", label:"Capital-strongman alliance archetype"},

    /* epistemic wiring */
    {s:"epist_hub", t:"rufo_method", type:"social", grade:"documented", label:"The explicit method"},
    {s:"rufo_method", t:"anti_dei_retreat", type:"social", grade:"documented", label:"Method produced the corporate retreats"},
    {s:"rufo_method", t:"universities", type:"legal", grade:"documented", label:"Method produced the federal pressure"},
    {s:"libsoftiktok", t:"epist_hub", type:"social", grade:"documented", label:"Target-painting arm"},
    {s:"libsoftiktok", t:"maga_influencers", type:"social", grade:"documented", label:"Feeds the influencer economy"},
    {s:"bannon_flood", t:"epist_hub", type:"social", grade:"documented", label:"Strategy of overload"},
    {s:"bannon_flood", t:"bannon", type:"social", grade:"documented", label:"His stated method"},
    {s:"ai_slop_elections", t:"epist_hub", type:"social", grade:"documented", label:"Fabrication industrialised"},
    {s:"ai_slop_elections", t:"midterms2026", type:"event", grade:"reported", label:"Active in the 2026 cycle"},
    {s:"platform_alignment", t:"epist_hub", type:"social", grade:"documented", label:"Owner incentives tilting the commons"},
    {s:"platform_alignment", t:"musk", type:"social", grade:"documented", label:"X's tilt under his ownership"},
    {s:"fake_local_news", t:"epist_hub", type:"social", grade:"documented", label:"Astroturf filling the local-news vacuum"},
    {s:"fake_local_news", t:"sinclair", type:"social", grade:"reported", label:"Local-news consolidation context"},
    {s:"church_broadcast", t:"epist_hub", type:"social", grade:"documented", label:"Faith lane's epistemic arm"},
    {s:"church_broadcast", t:"nrb", type:"social", grade:"documented", label:"Broadcast-ecosystem alignment"},
    {s:"sci_rejection", t:"epist_hub", type:"social", grade:"documented", label:"Manufactured doubt engine"},
    {s:"sci_rejection", t:"rfkj", type:"social", grade:"documented", label:"Health lane's epistemic driver"},
    {s:"sci_rejection", t:"climate_science_purge", type:"legal", grade:"documented", label:"Doubt production and record deletion converging"},

    /* sequence wiring */
    {s:"seq_hub", t:"seq_pre", type:"money", grade:"documented", label:"Purchase-looking pattern"},
    {s:"seq_hub", t:"seq_post", type:"money", grade:"documented", label:"Reward-looking pattern"},
    {s:"seq_hub", t:"seq_both", type:"money", grade:"documented", label:"Simultaneous-exchange pattern"},
    {s:"seq_pre", t:"qatar_jet_deal", type:"money", grade:"documented", date:"2025-Q2", label:"Gift preceded Qatar file advancement"},
    {s:"seq_pre", t:"sec_drop_sweep", type:"money", grade:"documented", date:"2024-Q4→2025-Q1", label:"PAC spend preceded enforcement stand-down"},
    {s:"seq_pre", t:"ice_budget", type:"money", grade:"documented", date:"2025-Q1", label:"Operator donations preceded the windfall"},
    {s:"seq_pre", t:"tariff_exemptions", type:"money", grade:"documented", date:"2025-Q1", label:"Inaugural gifts preceded carve-outs"},
    {s:"seq_post", t:"lutnick", type:"money", grade:"documented", date:"2025→2026", label:"Cantor positions grew as export decisions landed"},
    {s:"seq_post", t:"media_bargains", type:"money", grade:"documented", date:"2025-Q3", label:"Settlements followed merger approvals"},
    {s:"seq_post", t:"kremlev", type:"money", grade:"reported", label:"US treatment preceded his spending on the family"},
    {s:"seq_both", t:"trump_dinner", type:"money", grade:"documented", date:"2025-05", label:"Wallet accumulation timed with the dinner"},
    {s:"seq_both", t:"bessent_swf", type:"money", grade:"reported", label:"Treasury actions and market positioning proximate"},
    {s:"loop_closure", t:"seq_hub", type:"money", grade:"documented", label:"Sequences compound into the loop"},
    {s:"loop_closure", t:"enforcement_gap_node", type:"legal", grade:"documented", label:"The missing referee lets the loop close"},
    {s:"enforcement_gap_node", t:"scotus", type:"legal", grade:"documented", label:"Immunity ruling as structural removal"},
    {s:"enforcement_gap_node", t:"feared_no_ref", type:"money", grade:"reported", label:"Placeholder-like linkage to financial gaps"},
    {s:"seq_hub", t:"capture_hub", type:"money", grade:"documented", label:"Sequence view of the quid-pro-quo ledger"}
  );
  /* ============ end ADDENDUM v15 ============ */

  NODES.push(
    {id:"feared_no_ref", name:"Uncovered gift categories", lane:"seq", r:11,
     note:"The categories no statute reaches: personal-crypto appreciation, family-member employment, brand-fee flows, post-office employment promises, exclusive-membership access. Each documented on this map; none currently actionable (documented legal-analysis consensus)."}
  );

  /* ============ ADDENDUM v16 — SURVEILLANCE DEALS IN THE US ============== */
  /* Cross-reference: existing surveillance-tech nodes (Anduril, Clearview,*/
  /* Palantir, Paragon, NSO, GEO) against additional US-gov contractors,  */
  /* specific programmes, and the money trail.                            */

  NODES.push(
    /* --- the boring-but-massive US surveillance stack --- */
    {id:"oracle_gov", name:"Oracle (US gov cloud)", lane:"paramil", r:13,
     note:"Hosts TikTok US data as part of the forced-divestiture deal (documented Project Texas); Cerner acquisition put VA and military-health records inside Oracle Cloud (documented, 2022); Ellison is a Trump ally who floated a national database consolidated from federal data streams (documented remarks, 2025)."},
    {id:"aws_gov", name:"AWS GovCloud / Secret Region", lane:"paramil", r:12,
     note:"Amazon's classified cloud hosting much of the IC's workloads (documented contracts); JWCC part-winner despite protest losses (documented). Bezos's WaPo ownership and Blue Origin contracts sit in parallel with the national-security revenue line."},
    {id:"microsoft_gov", name:"Microsoft (Azure Gov /adi)", lane:"paramil", r:13,
     note:"The largest cloud landlord of the US government; JEDI's eventual winner, JWCC partner, Azure Government handling CUI/Secret workloads (documented); hosted the Israeli military's targets in Gaza operations (documented reporting, 2024); laid off staff who protested that hosting (documented, 2025)."},
    {id:"salesforce_gov", name:"Salesforce (agency CRMs)", lane:"paramil", r:10,
     note:"CRM contracts across civilian agencies and DHS components (documented procurement data) — the contact-and-case layer of bureaucratic surveillance."},
    {id:"adobe_sign_gov", name:"DocuSign/Adobe gov paperwork", lane:"paramil", r:8,
     note:"Forms-and-signature infrastructure inside enforcement workflows (documented vendor lists) — small-dollar but pervasive."},
    {id:"leidos", name:"Leidos", lane:"paramil", r:12,
     note:"Spin-off of SAIC; one of the largest IT and surveillance-support primes in the federal stack (documented revenue); Customs and Border Protection's primary IT contractor, TSA screening systems (documented contracts)."},
    {id:"booz_allen", name:"Booz Allen Hamilton", lane:"paramil", r:12,
     note:"The NSA-and-CIA-adjacent consultancy (documented history incl. Snowden's employer); embedded staff across IC and DHS; a quiet but massive recipient of classified digital-work contracts (documented)."},
    {id:"peraton", name:"Peraton / Maximus", lane:"paramil", r:11,
     note:"Veritas-owned Peraton and Maximus hold citizen-facing data systems — USCIS case processing, benefits verification, call centres (documented contracts). The paper-trail layer of identity control."},
    {id:"accenture_fed", name:"Accenture Federal", lane:"paramil", r:11,
     note:"Systems-integration prime on DHS/ICE digital modernisation (documented awards); Canadian-incorporated but US-fed-focused (documented)."},
    {id:"draghos", name:"Dragos / Critical-infrastructure monitoring", lane:"paramil", r:10,
     note:"Industrial-control-system monitoring sold to utilities and pipelines (documented market) — post-Colonial-Pipeline urgency turned infrastructure surveillance into a growth sector."},
    {id:"ring_doorbell", name:"Ring / Flock / neighbor cams", lane:"paramil", r:12,
     note:"Amazon's Ring partnered with 2,000+ police departments for doorbell-footage requests without warrants (documented reporting); Flock Safety's automated license-plate readers blanketed suburbs (documented) — privatised ambient surveillance sold back to the state."},
    {id:"pim_eye", name:"Predictive-policing software", lane:"paramil", r:11,
     note:"Geofeedia, PredPol lineage and successor tools targeting activism and predicting crime by neighbourhood (documented Brennan Center analyses) — the mechanism ACLU's 2016 work exposed and subsequent contractors refined."},
    {id:"cbp_one_biometrics", name:"Biometric-entry exit system", lane:"paramil", r:11,
     note:"CBP's facial-comparison at airports and land crossings (documented deployment); the mandated Biometric Entry-Exit program years behind and billions spent (GAO documented critiques)."},
    {id:"smartcity_sensors", name:"City sensor contracts", lane:"paramil", r:10,
     note:"Sidewalk-labs-style sensor deployments, acoustic-shot-detection (ShotSpotter, documented controversy over accuracy and bias), utility smart meters — ambient data collection at municipal scale (documented deployments)."},
    {id:"dnb_clearinghouse", name:"Data-broker clearinghouses", lane:"paramil", r:12,
     note:"Thomson Reuters CLEAR, LexisNexis Accurint, Experian-equivalents feeding ICE, IRS and DMV lookups (documented procurement and reporting) — commercial data brokers as the state's shadow database, avoiding warrant requirements (documented legal debates)."},
    {id:"phone_location_sales", name:"Phone-location data market", lane:"paramil", r:13,
     note:"Venntel, Babel Street, X-Mode and similar vendors selling smartphone location data scraped from apps to DHS, ICE, CBP and the military (documented Motherboard/404 Media reporting, 2020-25); the Fourth Amendment loophole — no warrant needed if you buy it (documented legal analysis)."},
    {id:"internet_traffic_tap", name:"Internet-backbone taps", lane:"paramil", r:12,
     note:"Upstream NSA collection under Section 702 (documented FISC records, PCLOB analysis); AT&T and other carriers' documented complicity (ProPublica/NSA slides). FISA reauthorization 2024 extended the authority (documented)."},
    {id:"dhs_social_media", name:"DHS social-media monitoring", lane:"paramil", r:11,
     note:"Customs and Border Protection and ICE contracting for social-media surveillance of migrants, refugees and citizens (documented Georgetown Law climate-report research); contract renewals across administrations (documented)."},
    {id:"gunshot_list_airline", name:"No-fly / watchlist machinery", lane:"paramil", r:12,
     note:"Terrorist Screening Database and related lists — documented errors, no effective recourse (documented litigation incl. Rahinah Ibrahim case); the American Civil Liberties Union challenged the system; watchlisting criteria remain largely secret (documented)."},
    {id:"face_recog_ban", name:"Face-recognition bans", lane:"paramil", r:11,
     note:"Cities that banned gov face-recognition (San Francisco, Portland, Minneapolis and more — documented ordinances); states regulating (Illinois BIPA, documented); the pushback itself mapped as a resistance lane counterpart."},

    /* --- specific US deals --- */
    {id:"deal_starlink_faa", name:"DEAL: Starlink ↔ FAA", lane:"capture", r:12,
     note:"Cross-reference: faa_starlink node already maps the no-bid conflict; the deal strand is the contract-value ambiguity — reported $2B potential over ten years (reported figure, unconfirmed total), with testing already deployed (documented deployments at key facilities)."},
    {id:"deal_palantir_ice", name:"DEAL: Palantir ↔ ICE ImmigrationOS", lane:"capture", r:13,
     note:"Cross-reference: palantir_contracts and palantir_nobid. Concrete US deal: the $30M ImmigrationOS prototype award extended April 2025 without competitive bidding, per documented contract records (reported value, documented process)."},
    {id:"deal_musk_doge_data", name:"DEAL: DOGE data-grabs", lane:"capture", r:13,
     note:"Cross-reference: doge. US deals in kind: access to Treasury payment systems, IRS taxpayer data, Social Security records, Dept of Ed data granted to Musk-affiliated engineers without normal privacy-review processes (documented court filings, reported extent); multiple injunctions and ongoing litigation (documented)."},
    {id:"deal_anduril_border", name:"DEAL: Anduril ↔ CBP towers", lane:"capture", r:12,
     note:"Cross-reference: anduril. Concrete US deal: IDIQ worth up to ~$1B awarded 2022 for autonomous surveillance towers across the southwest border (documented contract); expanded 2025 under the reconciliation bill's border funding (documented scaling)."},
    {id:"deal_clearview_ice", name:"DEAL: Clearview ↔ ICE/federal", lane:"capture", r:11,
     note:"Cross-reference: clearview. Concrete US deals: ICE, CBP and FBI searched billions of scraped faces (documented agency records via FOIA by Georgetown Law); the company's own conduct led to international fines (documented UK/AU/FR actions) but a US business continues (reported status)."},
    {id:"deal_paragon_us", name:"DEAL: Paragon ↔ US agencies?", lane:"capture", r:12,
     note:"Cross-reference: paragon. Reported: the Graphite spyware maker had a US government relationship — the exact client list remained opaque at sale to AE Industrial (reported, 2024-25); WhatsApp's documented exposure of Graphite targeting including US persons complicates the legality (documented). Whether any US agency was a customer remained unresolved in public record (reported)."},
    {id:"deal_geo_rates", name:"DEAL: GEO/CoreCivic ↔ ICE rates", lane:"capture", r:12,
     note:"Cross-reference: geo_corecivic and ice_bed_markup. Concrete US deals: documented above-negotiated per-bed rates as capacity surged (reported watchdog findings); the 2025 reconciliation bill funding enabled contract re-upping at scale (documented)."},
    {id:"deal_flight_data", name:"DEAL: Venntel/Babel ↔ DHS", lane:"capture", r:12,
     note:"Cross-reference: phone_location_sales. Concrete US deals: DHS components including ICE and CBP contracted for smartphone-location data without warrants (documented contract records and reporting, 2020-25); IRS and DoD also identified as customers (documented)."},
    {id:"deal_ring_pd", name:"DEAL: Ring ↔ police departments", lane:"capture", r:11,
     note:"Cross-reference: ring_doorbell. Concrete US deals: Amazon's partnership agreements with 2,000+ departments letting police request footage directly through the Neighbors app (documented reporting, 2020-24); no warrants required for requests (documented legal analysis)."},
    {id:"deal_microsoft_gaza", name:"DEAL: Microsoft ↔ Israeli military", lane:"capture", r:12,
     note:"Cross-reference: microsoft_gov. Concrete US-origin deal: Azure services contracted to the Israeli Ministry of Defense scaled massively during the Gaza war (documented reporting, 2024); Microsoft staff sit-ins and firings (documented, 2025). The deal is US-company-facilitated military targeting (reported assessments)."}
  );

  LINKS.push(
    {s:"oracle_gov", t:"tiktok", type:"money", grade:"documented", label:"Project Texas: Oracle hosts TikTok's US data"},
    {s:"oracle_gov", t:"larryellison", type:"appoint", grade:"documented", label:"Ellison's database ambitions and Trump alliance"},
    {s:"aws_gov", t:"amazon", type:"social", grade:"documented", label:"Bezos's national-security revenue line"},
    {s:"microsoft_gov", t:"bigtech", type:"money", grade:"documented", label:"The largest federal cloud landlord"},
    {s:"leidos", t:"ice_expansion", type:"money", grade:"documented", label:"CBP/TSA IT backbone"},
    {s:"booz_allen", t:"intelligence", type:"money", grade:"documented", label:"Embedded consultancy across the IC"},
    {s:"peraton", t:"ice_expansion", type:"money", grade:"documented", label:"Citizen-data systems inside DHS"},
    {s:"accenture_fed", t:"ice_expansion", type:"money", grade:"documented", label:"DHS/ICE digital modernisation prime"},
    {s:"ring_doorbell", t:"bigtech", type:"money", grade:"documented", label:"Amazon's doorbell-to-police pipeline"},
    {s:"ring_doorbell", t:"domesticdeploy", type:"social", grade:"documented", label:"Privatised ambient surveillance feeding law enforcement"},
    {s:"pim_eye", t:"domesticdeploy", type:"legal", grade:"documented", label:"Predictive policing targeting activism"},
    {s:"cbp_one_biometrics", t:"ice_expansion", type:"money", grade:"documented", label:"The biometric-entry deployment"},
    {s:"smartcity_sensors", t:"domesticdeploy", type:"money", grade:"reported", label:"Ambient municipal data collection"},
    {s:"dnb_clearinghouse", t:"ice_expansion", type:"money", grade:"documented", label:"Data brokers as the state's shadow database"},
    {s:"dnb_clearinghouse", t:"irs", type:"money", grade:"documented", label:"Broker lookups feeding tax enforcement"},
    {s:"phone_location_sales", t:"ice_expansion", type:"money", grade:"documented", label:"Smartphone-location data sold to ICE"},
    {s:"phone_location_sales", t:"dnb_clearinghouse", type:"money", grade:"documented", label:"The broker layer of the location market"},
    {s:"internet_traffic_tap", t:"intelligence", type:"legal", grade:"documented", label:"Section 702 backbone collection"},
    {s:"dhs_social_media", t:"ice_expansion", type:"money", grade:"documented", label:"Social-media surveillance of migrants"},
    {s:"gunshot_list_airline", t:"domesticdeploy", type:"legal", grade:"documented", label:"Watchlist machinery without recourse"},
    {s:"face_recog_ban", t:"resistance_immig", type:"social", grade:"documented", label:"The pushback lane's tech-specific counterpart"},

    /* cross-links to existing nodes */
    {s:"deal_starlink_faa", t:"faa_starlink", type:"money", grade:"reported", label:"Same deal, contract-value strand"},
    {s:"deal_palantir_ice", t:"palantir_nobid", type:"money", grade:"documented", label:"The $30M ImmigrationOS prototype"},
    {s:"deal_palantir_ice", t:"palantir_contracts", type:"money", grade:"documented", label:"Same contracts, deal-value view"},
    {s:"deal_musk_doge_data", t:"doge", type:"legal", grade:"documented", label:"The data-grab strand"},
    {s:"deal_musk_doge_data", t:"musk", type:"social", grade:"documented", label:"Musk-affiliated engineers did the grabs"},
    {s:"deal_anduril_border", t:"anduril", type:"money", grade:"documented", label:"The ~$1B tower IDIQ"},
    {s:"deal_anduril_border", t:"border_contractors", type:"money", grade:"documented", label:"Same procurement posture"},
    {s:"deal_clearview_ice", t:"clearview", type:"money", grade:"documented", label:"The agency-search deals"},
    {s:"deal_paragon_us", t:"paragon", type:"money", grade:"reported", label:"The unresolved US-client question"},
    {s:"deal_geo_rates", t:"geo_corecivic", type:"money", grade:"reported", label:"The rate-overpayment deals"},
    {s:"deal_geo_rates", t:"ice_bed_markup", type:"money", grade:"reported", label:"Capture-ledger's bed-markup spoke"},
    {s:"deal_flight_data", t:"phone_location_sales", type:"money", grade:"documented", label:"DHS as the customer"},
    {s:"deal_flight_data", t:"ice_expansion", type:"money", grade:"documented", label:"ICE as the customer"},
    {s:"deal_ring_pd", t:"ring_doorbell", type:"money", grade:"documented", label:"The department-partnership deals"},
    {s:"deal_microsoft_gaza", t:"microsoft_gov", type:"money", grade:"documented", label:"The Israeli MoD Azure contracts"},
    {s:"deal_microsoft_gaza", t:"netanyahu", type:"money", grade:"reported", label:"The US-company-facilitated targeting strand"},

    /* feed the surveillance lane into the capture ledger */
    {s:"deal_flight_data", t:"capture_hub", type:"money", grade:"documented", label:"The Fourth-Amendment loophole as capture"},
    {s:"deal_palantir_ice", t:"capture_hub", type:"money", grade:"documented", label:"Sole-source as capture"},
    {s:"deal_geo_rates", t:"capture_hub", type:"money", grade:"reported", label:"Rate manipulation as capture"},
    {s:"deal_musk_doge_data", t:"capture_hub", type:"legal", grade:"documented", label:"Data-access without review as capture"}
  );
  /* ============ end ADDENDUM v16 ============ */

  NODES.push(
    {id:"larryellison", name:"Larry Ellison", lane:"paramil", r:12,
     note:"Oracle co-founder and CTO; Trump ally and Trump-donor (documented); floated consolidating American data into one database for AI analysis (documented remarks, 2025); his Oracle hosts TikTok's US data and federal health records."},
    {id:"intelligence", name:"Intelligence community apparatus", lane:"paramil", r:14,
     note:"The IC proper — NSA, CIA, FBI, DIA and their contracting ecosystem; Gabbard's ODNI and Patel's FBI reshape the top while the contractor layer below persists (documented structure); the surveillance-to-policy pipeline's institutional core."},
    {id:"irs", name:"Internal Revenue Service", lane:"admin", r:12,
     note:"Now also a data-access battleground — DOGE-requested taxpayer data access litigated in 2025 (documented); Blanche's stall leverage; the agency as both enforcement and surveillance infrastructure."},
    {id:"midterms2026", name:"2026 midterm cycle", lane:"elect", r:12,
     note:"The immediate electoral battleground: redistricting wars, AI-generated content, administration-aligned money at record levels, Trump-backed primary candidates vs. incumbent Republicans in key races (documented landscape)."}
  );

  LINKS.push(
    {s:"larryellison", t:"trump", type:"money", grade:"documented", label:"Alliance and donations"},
    {s:"intelligence", t:"patel", type:"appoint", grade:"documented", label:"FBI under Patel"},
    {s:"intelligence", t:"gabbard", type:"appoint", grade:"documented", label:"ODNI under Gabbard"},
    {s:"irs", t:"blanche", type:"legal", grade:"documented", label:"DOJ leverage over the IRS stall"},
    {s:"irs", t:"doge", type:"legal", grade:"documented", label:"Taxpayer-data access litigation"},
    {s:"midterms2026", t:"ai_slop_elections", type:"event", grade:"reported", label:"Fabricated content in the 2026 cycle"},
    {s:"midterms2026", t:"redistrict", type:"legal", grade:"documented", label:"Map wars feeding the cycle"}
  );
  /* ============ end supplementary nodes ============ */

  /* ============ ADDENDUM v17 — SURVEILLANCE-WATCH CROSS-REFERENCE ========= */
  /* Source: junk/surveillance-watch-entities.txt (1,012 entities,        */
  /* harmIndex 1-4, providingTo lists). Filter: US-HQ harm-4 entities     */
  /* providing to the US government (48), plus foreign harm-4 entities    */
  /* providing TO the US (56). Cross-referenced to map nodes.             */

  NODES.push(
    /* --- confirmed US-HQ harm-4 used-by-US entities (dataset-verified) --- */
    {id:"sw_babel", name:"Babel Street [SW harm-4]", lane:"paramil", r:12,
     note:"US HQ. Types: AI-powered, social-media monitoring, data broker, USED BY ICE. Confirmed in the Surveillance Watch dataset as a US-government supplier at top harm grade — the locate-anyone-via-apps vendor feeding DHS/ICE (dataset + prior reporting). Cross-ref: phone_location_sales."},
    {id:"sw_flock", name:"Flock Safety [SW harm-4]", lane:"paramil", r:12,
     note:"US HQ. Types: AI, drones, license-plate recognition, USED BY ICE. Dataset-confirmed top-harm: the ALPR network blanketing suburbs and handing plate data to ICE (documented reporting + dataset). Cross-ref: ring_doorbell lane context."},
    {id:"sw_penlink", name:"PenLink [SW harm-4]", lane:"paramil", r:11,
     note:"US HQ. Types: AI, social-media monitoring, USED BY ICE. Long-running law-enforcement surveillance vendor; dataset confirms ICE usage (dataset + documented reporting)."},
    {id:"sw_motorola", name:"Motorola Solutions [SW harm-4]", lane:"paramil", r:13,
     note:"US HQ. Types: AI, facial recognition, ALPR, USED BY ICE. The command-center Software (CommandCentral) and body-camera/VPR ecosystem monopoly across US police (dataset + documented); the quiet backbone of US police-tech."},
    {id:"sw_lexisnexis", name:"LexisNexis Risk [SW harm-3]", lane:"paramil", r:12,
     note:"US HQ. Types: AI, facial rec, data broker, ALPR, USED BY ICE. The broker giant behind Accurint lookups; dataset confirms ICE as customer (dataset + documented FOIA). Cross-ref: dnb_clearinghouse."},
    {id:"sw_thomson_reuters", name:"Thomson Reuters [SW harm-3]", lane:"paramil", r:11,
     note:"Canadian HQ, provides TO US. Types: data broker, USED BY ICE, ALPR. CLEAR database feeding ICE/IRS lookups (dataset + documented procurement). Cross-ref: dnb_clearinghouse."},
    {id:"sw_venntel", name:"Venntel [SW harm-3]", lane:"paramil", r:11,
     note:"US HQ. Types: AI, data broker, USED BY ICE. Smartphone-location resale to DHS (dataset + documented reporting); theFourth-Amendment-loophole vendor par excellence. Cross-ref: phone_location_sales, deal_flight_data."},
    {id:"sw_shadowdragon", name:"ShadowDragon [SW harm-3]", lane:"paramil", r:10,
     note:"US HQ. Types: AI, social-media monitoring, USED BY ICE. SocialNet tool crawling 200+ platforms (documented reporting + dataset)."},
    {id:"sw_leidos", name:"Leidos [SW harm-3]", lane:"paramil", r:11,
     note:"US HQ. Types: drones, facial rec, AI. Dataset-confirms scope; already on the map — this tags it with the dataset grade. Cross-ref: leidos."},
    {id:"sw_booz", name:"Booz Allen [SW harm-3]", lane:"paramil", r:11,
     note:"US HQ. Types: AI, USED BY ICE. Dataset-tagged; already on map — booz_allen."},
    {id:"sw_corecivic", name:"CoreCivic [SW harm-3]", lane:"paramil", r:11,
     note:"US HQ. Types: USED BY ICE. Dataset-tagged version of the detention operator; same entity as geo_corecivic lane entry."},
    {id:"sw_skydio", name:"Skydio [SW harm-4]", lane:"paramil", r:11,
     note:"US HQ. Types: AI, drones, student monitoring, USED BY ICE. US drone maker with police and ICE use, plus school-monitoring deployments (dataset + documented reporting)."},
    {id:"sw_bi_incorp", name:"BI Incorporated [SW harm-4]", lane:"paramil", r:11,
     note:"US HQ. Types: AI, facial rec, location tracking, USED BY ICE. Runs ICE's Alternatives-to-Detention ankle-monitor program (documented + dataset) — 'alternatives' that surveil 24/7."},
    {id:"sw_geogroup", name:"Geo Group [SW harm-4]", lane:"paramil", r:11,
     note:"US HQ. Types: AI, facial rec, USED BY ICE. Dataset tags it top-harm; already mapped as geo_corecivic — this adds the facial-recognition and AI layer to the detention operator's profile."},
    {id:"sw_mvm", name:"MVM Inc [SW harm-4]", lane:"paramil", r:10,
     note:"US HQ. Types: USED BY ICE. Transport and support contractor already on map (mvm_caci); dataset confirms top-harm ICE usage."},
    {id:"sw_manotech", name:"ManTech [SW harm-4]", lane:"paramil", r:10,
     note:"US HQ. Types: USED BY ICE, AI, social-media monitoring. The IC-adjacent contractor with an ICE social-surveillance arm (dataset + documented)."},
    {id:"sw_tigerswan", name:"TigerSwan [SW harm-4]", lane:"paramil", r:10,
     note:"US HQ. Types: social-media monitoring, USED BY ICE. The private-security firm that ran counter-surveillance on Standing Rock (documented exposés) — dataset confirms ICE usage."},
    {id:"sw_fog", name:"Fog Data Science [SW harm-4]", lane:"paramil", r:10,
     note:"US HQ. Types: AI, data broker, USED BY ICE. Bulk social-media scraping sold to ICE (dataset + documented reports)."},
    {id:"sw_boldend", name:"Boldend [SW harm-4]", lane:"paramil", r:10,
     note:"US HQ. Types: spyware. US-based offensive tooling developer (dataset); Raytheon/RTX-affiliated investors (reported)."},
    {id:"sw_grayshift", name:"Grayshift [SW harm-4]", lane:"paramil", r:10,
     note:"US HQ. Types: forensic extraction. The GrayKey iPhone-unlocking box sold to federal and local police (dataset + documented reporting)."},
    {id:"sw_ss8", name:"SS8 [SW harm-4]", lane:"paramil", r:10,
     note:"US HQ. Types: AI, spyware, comms interception, location tracking. Lawful-intercept and telecom-metadata vendor (dataset + documented)."},
    {id:"sw_cellebrite", name:"Cellebrite [SW harm-4]", lane:"paramil", r:12,
     note:"Israeli HQ, provides TO US. Types: AI, forensic extraction, USED BY ICE. The phone-extraction standard across ICE, FBI and local police (dataset + documented reporting); documented sales to authoritarian governments alongside (documented reporting)."},
    {id:"sw_cobwebs", name:"Cobwebs Technologies [SW harm-4]", lane:"paramil", r:11,
     note:"Israeli HQ, provides TO US. Types: AI, social-media monitoring, USED BY ICE, location tracking. Web-intelligence scraping sold to ICE (dataset + documented reporting)."},
    {id:"sw_anyvision", name:"AnyVision [SW harm-4]", lane:"paramil", r:11,
     note:"Israeli HQ, provides TO US. Types: AI, facial recognition. West-Palestinian checkpoint face-recognition vendor (documented reporting, NBC 2019); US availability documented by dataset."},
    {id:"sw_verint", name:"Verint [SW harm-4]", lane:"paramil", r:11,
     note:"Israeli HQ, provides TO US. Types: AI, social-media monitoring, spyware, comms interception. The lawful-intercept incumbent; descendant of the Comverse wiretap controversy (documented, 2000s)."},
    {id:"sw_tokka", name:"Toka [SW harm-4]", lane:"paramil", r:10,
     note:"Israeli HQ, provides TO US. Types: AI, forensic extraction, spyware. Founded by Ehud Barak (documented); marketed for 'lawful hacking' (documented marketing)."},
    {id:"sw_elbit", name:"Elbit Systems [SW harm-4]", lane:"paramil", r:12,
     note:"Israeli HQ, provides TO US. Types: AI, drones, Frontex contractor. The occupied-territories-tested surveillance stack sold to US border and police markets (dataset + documented reporting). Cross-ref: kushner's Phoenix/Elbit position in the Affinity portfolio."},
    {id:"sw_hikvision", name:"Hikvision / Dahua [SW harm-4]", lane:"paramil", r:11,
     note:"Chinese HQ, provides TO US. Types: AI, facial recognition. Sanctioned-but-still-in-channel Chinese camera giants documented in US gov/facility deployments despite restrictions (documented reporting + dataset)."},
    {id:"sw_finfisher", name:"FinFisher [SW harm-4]", lane:"paramil", r:11,
     note:"German HQ, provides TO US. Types: spyware, comms interception. The Gamma-group espionage suite documented deployed against dissidents worldwide (documented reporting); dataset flags US availability."},
    {id:"sw_predator", name:"Predator [SW harm-4]", lane:"paramil", r:11,
     note:"Greek HQ, provides TO US. Types: spyware, comms interception. The Intellexa spyware documented used against Americans (documented, 2024-25 reporting on US persons targeted); EU sanctioned the chain (documented)."},
    {id:"sw_narus", name:"Narus [SW harm-3]", lane:"paramil", r:10,
     note:"US HQ. Types: AI, comms interception. The AT&T backbone-tap hardware lineage (Hepting v. AT&T documented); Boeing-owned at the time (documented). Cross-ref: internet_traffic_tap."},

    /* --- DEAL nodes: specific US deals surfaced by cross-referencing --- */
    {id:"deal_sw_cellebrite_ice", name:"DEAL: Cellebrite ↔ ICE", lane:"capture", r:11,
     note:"Dataset-confirmed ICE usage of Cellebrite phone-extraction (dataset) layered on documented reporting of federal contracts — handset forensics for immigration enforcement without clear warrant discipline (documented reporting)."},
    {id:"deal_sw_babel_dhs", name:"DEAL: Babel Street ↔ DHS/ICE", lane:"capture", r:11,
     note:"Dataset-confirmed top-harm ICE usage (dataset) + documented reporting on Locate X location-sharing — the app-data-to-agency pipeline."},
    {id:"deal_sw_flock_ice", name:"DEAL: Flock ↔ ICE/network", lane:"capture", r:11,
     note:"Dataset-confirmed ICE usage of Flock's ALPR network (dataset) — suburban plate-readers as federal enforcement infrastructure, the deal you're standing under."},
    {id:"deal_sw_bi_atd", name:"DEAL: BI Incorporated ↔ ICE ATD", lane:"capture", r:11,
     note:"Dataset-confirmed: BI runs ICE's Alternatives-to-Detention ankle monitors (dataset + documented contract) — the profitable 'alternative' that is itself mass surveillance."},
    {id:"deal_sw_lexis_ice", name:"DEAL: LexisNexis ↔ ICE", lane:"capture", r:11,
     note:"Dataset-confirmed ICE usage of LexisNexis Risk (dataset) + documented Georgetown FOIA showing ICE bought billions of lookups (documented reporting)."},
    {id:"deal_sw_cobwebs_ice", name:"DEAL: Cobwebs ↔ ICE", lane:"capture", r:11,
     note:"Dataset-confirmed ICE usage of the Israeli web-scraping suite (dataset + documented reporting)."},
    {id:"deal_sw_predator_us", name:"DEAL: Predator ↔ US persons targeted", lane:"capture", r:11,
     note:"Dataset flags Predator as providing to US; documented reporting shows Americans targeted with it (documented, 2024-25). The deal here is the unresolved US-customer question — same posture as the Paragon node."},
    {id:"deal_sw_elbit_border", name:"DEAL: Elbit ↔ US border", lane:"capture", r:11,
     note:"Dataset-confirmed US provision (dataset) + documented border contracts: the surveillance towers tested on Palestinian populations then sold to CBP (documented reporting). The Kushner-affinity position makes this a family-adjacent deal too."},
    {id:"deal_sw_hik_us", name:"DEAL: Hikvision/Dahua ↔ US facilities", lane:"capture", r:10,
     note:"Dataset flags US provision (dataset); documented reporting shows sanctioned Chinese cameras persisting in US government-adjacent facilities (documented)."},
    {id:"deal_sw_moto_bodycams", name:"DEAL: Motorola ↔ police nationwide", lane:"capture", r:11,
     note:"Dataset-confirmed top-harm (dataset) + documented ubiquity: CommandCentral, body cams, ALPR as the standard US police-stack — the quietest mass deal on the map."}
  );

  LINKS.push(
    /* dataset cross-ref links */
    {s:"sw_babel", t:"phone_location_sales", type:"money", grade:"documented", label:"Dataset-confirmed location/social vendor"},
    {s:"sw_babel", t:"ice_expansion", type:"money", grade:"documented", label:"Dataset: USED BY ICE (harm-4)"},
    {s:"sw_flock", t:"ice_expansion", type:"money", grade:"documented", label:"Dataset: USED BY ICE (harm-4)"},
    {s:"sw_flock", t:"ring_doorbell", type:"money", grade:"documented", label:"Same privatised-ambient-surveillance layer"},
    {s:"sw_penlink", t:"ice_expansion", type:"money", grade:"documented", label:"Dataset: USED BY ICE (harm-4)"},
    {s:"sw_motorola", t:"domesticdeploy", type:"money", grade:"documented", label:"The police-tech backbone"},
    {s:"sw_lexisnexis", t:"dnb_clearinghouse", type:"money", grade:"documented", label:"The broker giant, dataset-tagged"},
    {s:"sw_thomson_reuters", t:"dnb_clearinghouse", type:"money", grade:"documented", label:"CLEAR feeds ICE/IRS (dataset + FOIA)"},
    {s:"sw_venntel", t:"deal_flight_data", type:"money", grade:"documented", label:"Already mapped; dataset-tagged harm-3"},
    {s:"sw_shadowdragon", t:"dhs_social_media", type:"money", grade:"documented", label:"SocialNet crawling (dataset-tagged)"},
    {s:"sw_leidos", t:"leidos", type:"money", grade:"documented", label:"Same entity, dataset grade"},
    {s:"sw_booz", t:"booz_allen", type:"money", grade:"documented", label:"Same entity, dataset grade"},
    {s:"sw_corecivic", t:"geo_corecivic", type:"money", grade:"documented", label:"Same entity, dataset grade"},
    {s:"sw_skydio", t:"ice_expansion", type:"money", grade:"documented", label:"Dataset: USED BY ICE (harm-4)"},
    {s:"sw_bi_incorp", t:"ice_expansion", type:"money", grade:"documented", label:"Dataset: USED BY ICE (harm-4)"},
    {s:"sw_geogroup", t:"geo_corecivic", type:"money", grade:"documented", label:"Adds AI/face-rec to the detention operator"},
    {s:"sw_mvm", t:"mvm_caci", type:"money", grade:"documented", label:"Same entity, dataset grade"},
    {s:"sw_manotech", t:"ice_expansion", type:"money", grade:"documented", label:"Dataset: USED BY ICE (harm-4)"},
    {s:"sw_tigerswan", t:"domesticdeploy", type:"social", grade:"documented", label:"Standing Rock counter-surveillance lineage"},
    {s:"sw_fog", t:"ice_expansion", type:"money", grade:"documented", label:"Dataset: USED BY ICE (harm-4)"},
    {s:"sw_boldend", t:"paragon", type:"social", grade:"documented", label:"Offensive-tooling peer"},
    {s:"sw_grayshift", t:"ice_expansion", type:"money", grade:"documented", label:"Forensic extraction in the stack"},
    {s:"sw_ss8", t:"internet_traffic_tap", type:"money", grade:"documented", label:"Lawful-intercept lineage"},
    {s:"sw_cellebrite", t:"ice_expansion", type:"money", grade:"documented", label:"Dataset: USED BY ICE (harm-4)"},
    {s:"sw_cobwebs", t:"ice_expansion", type:"money", grade:"documented", label:"Dataset: USED BY ICE (harm-4)"},
    {s:"sw_anyvision", t:"clearview", type:"social", grade:"documented", label:"Checkpoint-FR peer"},
    {s:"sw_verint", t:"internet_traffic_tap", type:"money", grade:"documented", label:"Wiretap incumbent"},
    {s:"sw_tokka", t:"paragon", type:"social", grade:"documented", label:"'Lawful hacking' peer"},
    {s:"sw_elbit", t:"kushner_coi", type:"money", grade:"documented", label:"Affinity's Elbit position cross-ref"},
    {s:"sw_elbit", t:"border_contractors", type:"money", grade:"documented", label:"Tested-then-sold border stack"},
    {s:"sw_hikvision", t:"smartcity_sensors", type:"money", grade:"reported", label:"Sanctioned-but-present camera layer"},
    {s:"sw_finfisher", t:"nso", type:"social", grade:"documented", label:"Spyware-peer lineage"},
    {s:"sw_predator", t:"paragon", type:"social", grade:"documented", label:"Intellexa/Paragon adjacency"},
    {s:"sw_narus", t:"internet_traffic_tap", type:"money", grade:"documented", label:"AT&T backbone-tap hardware"},

    /* deal cross-refs */
    {s:"deal_sw_cellebrite_ice", t:"sw_cellebrite", type:"money", grade:"documented", label:"The ICE extraction deal"},
    {s:"deal_sw_babel_dhs", t:"sw_babel", type:"money", grade:"documented", label:"The DHS location deal"},
    {s:"deal_sw_babel_dhs", t:"capture_hub", type:"money", grade:"documented", label:"Feeds the quid-pro-quo ledger"},
    {s:"deal_sw_flock_ice", t:"sw_flock", type:"money", grade:"documented", label:"The ALPR-to-ICE deal"},
    {s:"deal_sw_flock_ice", t:"capture_hub", type:"money", grade:"documented", label:"The quietest mass-surveillance deal"},
    {s:"deal_sw_bi_atd", t:"sw_bi_incorp", type:"money", grade:"documented", label:"The ATD ankle-monitor deal"},
    {s:"deal_sw_bi_atd", t:"ice_expansion", type:"money", grade:"documented", label:"'Alternatives' as surveillance"},
    {s:"deal_sw_lexis_ice", t:"sw_lexisnexis", type:"money", grade:"documented", label:"The billions-of-lookups deal"},
    {s:"deal_sw_cobwebs_ice", t:"sw_cobwebs", type:"money", grade:"documented", label:"The Israeli-web-scraping deal"},
    {s:"deal_sw_predator_us", t:"sw_predator", type:"money", grade:"reported", label:"The unresolved US-customer question"},
    {s:"deal_sw_elbit_border", t:"sw_elbit", type:"money", grade:"documented", label:"The tested-then-sold border deal"},
    {s:"deal_sw_elbit_border", t:"capture_hub", type:"money", grade:"documented", label:"Kushner-adjacent border deal"},
    {s:"deal_sw_hik_us", t:"sw_hikvision", type:"money", grade:"reported", label:"The sanctioned-but-present deals"},
    {s:"deal_sw_moto_bodycams", t:"sw_motorola", type:"money", grade:"documented", label:"The nationwide police-stack deal"},
    {s:"deal_sw_moto_bodycams", t:"capture_hub", type:"money", grade:"documented", label:"Ubiquity as the capture form"}
  );
  /* ============ end ADDENDUM v17 ============ */

  /* ============ ADDENDUM v18 — THE UNSEEN LAYERS ========================= */
  /* Domains most readers never connect to power: utility commissions,      */
  /* state legislatures, insurance, pharmacy middlemen, agricultural        */
  /* monopolies, housing, courts in race/class, and the private-equity      */
  /* roll-up of civic infrastructure. Same grades as throughout:            */
  /* documented = filings/hearings/on-the-record; reported = named outlets;*/
  /* alleged = single-source or unverified.                                 */

  LANES.utility  = {label:"UTILITIES / ENERGY CAPTURE", color:"#f59e0b", ax:0.68, ay:0.36};
  LANES.insure   = {label:"INSURANCE / HEALTH MONEY",    color:"#14b8a6", ax:0.30, ay:0.62};
  LANES.statepow = {label:"STATE LEGISLATURES",          color:"#4ade80", ax:0.16, ay:0.52};
  LANES.agri     = {label:"FOOD / AGRI / WATER",         color:"#a3e635", ax:0.06, ay:0.72};
  LANES.housing  = {label:"HOUSING / LAND",              color:"#fb7185", ax:0.44, ay:0.84};
  LANES.rollup   = {label:"ROLL-UP / PRIVATE EQUITY",    color:"#c084fc", ax:0.58, ay:0.42};
  LANES.data     = {label:"DATA BROKERS / IDENTITY",     color:"#60a5fa", ax:0.88, ay:0.60};

  NODES.push(
    /* --- UTILITY & ENERGY REGULATORY CAPTURE --- */
    {id:"utility_key", name:"Regulated-utility model", lane:"utility", r:13,
     note:"The 'guaranteed monopoly' bargain: state regulators grant a protected service territory and a statutory rate of return in exchange for oversight. The oversight is where capture lives: in 2024-25 state commissions repeatedly approved rate increases over staff recommendation while the same utilities funded the commissioners' campaigns and boards (documented rate cases, reported reporting). Cross-ref: unitary, capture_hub."},
    {id:"puc_capture", name:"Public utility commission capture", lane:"utility", r:12,
     note:"State PUCs set rates, approve mergers and decide who bears wildfire or storm costs. Reports across the West show commissioners drawn from utility ranks and utilities funding 'independent' studies used to justify rates (reported). The public pays through bills; the regulator is the counterweight that is supposed to stop it."},
    {id:"data_center_grid", name:"Data-centre grid subsidy", lane:"utility", r:12,
     note:"Hyperscaler AI data centres share power with ratepayers: special tariff structures and long-term purchase agreements mean residential customers absorb infrastructure costs while companies receive tax breaks (reported across states, 2025-26). Cross-ref: grid_ai, stargate."},
    {id:"ratepayer_bill", name:"Ratepayer burden", lane:"utility", r:11,
     note:"The downstream node: where the deal lands. Fixed-charge increases, storm-cost recovery riders, and special large-load tariffs — the quiet way capital is transferred from households to utilities and their largest customers (documented filings; reported analysis)."},
    {id:"wildfire_cost", name:"Wildfire cost socialisation", lane:"utility", r:11,
     note:"After catastrophic fires, utility liability is capped and moved to a state fund paid by ratepayers — the clearest example of private profit, socialised loss (documented legislation in multiple states, 2020s). "},

    /* --- INSURANCE & PHARMACY MIDDLEMEN --- */
    {id:"pbm", name:"Pharmacy benefit managers (PBMs)", lane:"insure", r:13,
     note:"The middlemen between drugmaker, insurer and pharmacy. Spread pricing and opaque rebates mean the same insulin or inhaler costs multiples more via a PBM than cash price at the counter. FTC and state investigations documented the spread (Senate 2024 report, FTC 2025 lawsuit); the regulator rarely caps the spread directly. Cross-ref: health lane, pharma_ceos."},
    {id:"spread_pricing", name:"Spread pricing", lane:"insure", r:11,
     note:"The mechanical engine of the PBM model: the PBM charges the insurer one price and pays the pharmacy another, keeping the difference. Ohio and Kentucky Medicaid audits documented the practice and the overcharges (documented audits)."},
    {id:"insurer_deductible", name:"Deductible & claim-denial machine", lane:"insure", r:12,
     note:"Insurance companies raise premiums while denying care with automated prior-authorisation systems — one 2023 Calawyers study found denial rates up to 25% in ACA markets (reported). The 'denial equation' is a profit centre, not an edge case (documented reporting + state surveys)."},
    {id:"prior_auth_ai", name:"AI claim denial", lane:"insure", r:11,
     note:"Insurers deploy algorithms to auto-deny claims and appeals without human review; CMS rules target it and class actions challenged it (reported 2024-25). The model learns what a 'high-risk' patient looks like — and denies before diagnosis."},
    {id:"medicaid_budget", name:"Medicaid funding leverage", lane:"insure", r:11,
     note:"Federal Medicaid money is the single largest source of state revenue; conditions attached to it (work requirements, block grants) become the mechanism by which a policy gets imposed without a state vote (documented proposal history; reported effect estimates)."},

    /* --- STATE LEGISLATURES: THE QUIET POWER --- */
    {id:"state_legis", name:"State legislatures", lane:"statepow", r:13,
     note:"The place most people never look: purple states with gerrymandered supermajorities pass laws far outside their popular vote — abortion, voting, school curricula, local pre-emption (documented examples). The US Supreme Court's Rose case upheld independent legislatures; state courts are now the only check."},
    {id:"model_legislation", name:"Model-legislation network (ALEC-style)", lane:"statepow", r:12,
     note:"Corporate-drafted model bills are circulated to state legislators and passed nearly verbatim — pre-emption of local minimum wage, right-to-work, data privacy carveouts (documented leakage of one ALEC bill across dozens of states; reported on similar groups). Lawmakers introduce them; constituents rarely see the source."},
    {id:"state_preemption", name:"Pre-emption of local democracy", lane:"statepow", r:11,
     note:"State legislatures stripping cities of the power to set minimum wages, rent caps, plastic bans, or police oversight (documented examples). It is a franchise question: the more local the decision, the more majorities are overridden."},
    {id:"state_capture_hub", name:"State capture hub", lane:"statepow", r:12,
     note:"Where state-level money meets policy: governors' races cost tens of millions; two dozen states allow unlimited corporate donations; utility/insurance/trial-lawyer industries are the largest funders (reported, governors' association data)."},
    {id:"court_elections", name:"State judicial elections", lane:"statepow", r:12,
     note:"Judges in most states are elected, and races are now funded by party committees and outside groups — judicial campaign spending passed $100M in some cycles (reported). Where a judge rules on a funder's statute, recusal rules are discretionary." },

    /* --- FOOD, AGRI, WATER --- */
    {id:"agri_monopoly", name:"Four-firm food concentration", lane:"agri", r:12,
     note:"A handful of firms control most of the meatpacking, grain, seed and grocery supply chain — four companies control roughly four-fifths of beef processing and about half of seed (USDA concentration reports, documented). The price of food at the checkout has little to do with the farmgate price."},
    {id:"food_deserts", name:"Food desert economics", lane:"agri", r:11,
     note:"The other side of concentration: dollar stores expand into poor rural and urban tracts where supermarkets withdraw, changing the local food supply and wage floor (USDA research; documented). The 'choice' is priced."},
    {id:"water_rights", name:"Water rights markets", lane:"agri", r:12,
     note:"In the US West, water is a property right that can be bought and moved — hedge funds and tech investors now trade it as an asset; a single company often holds senior rights that outrank a town's (reported, WSJ/ProPublica). The legal doctrine assigns priority by timing, not need."},
    {id:"farm_subsidy", name:"Farm subsidy asymmetry", lane:"agri", r:11,
     note:"Large operators receive the majority of crop insurance and commodity payments; small farms receive a fraction (GAO/EWG analysis, documented). Policy is captured in the distribution, not the headline."},
    {id:"poison_capture", name:"Pesticide & chemical pre-emption", lane:"agri", r:11,
     note:"State and federal pre-emption of local pesticide limits, and industry-funded science in EPA re-registration decisions (reported). Local air-monitoring in agricultural communities is frequently the only evidence that exists." },

    /* --- HOUSING / LAND --- */
    {id:"housing_finance", name:"Housing finance channel", lane:"housing", r:12,
     note:"The apparatus that prices shelter: securitized mortgages, Fannie/Freddie guarantees, and institutional single-family rental REITs. In the 2021-24 boom, a few dozen institutional landlords bought tens of thousands of homes, concentrating power over a city's rents (reported, documented transaction data)."},
    {id:"sfr_reits", name:"Single-family rental REITs", lane:"housing", r:11,
     note:"Wall Street owning homes: firms like Invitation Homes and Pretium's Progress Residential own large portfolios and are among the biggest eviction plaintiffs (reported, evidenced in county court data). A home as a 'spread' rather than a place."},
    {id:"land_assemblage", name:"Land banking & assemblage", lane:"housing", r:10,
     note:"Buying parcels quietly through shell entities to assemble land at below-market prices, then forcing rezoning or parking/warehouse use without a public vote (reported; parcel-level tracing). It is the local utility-mapping trick applied to ground." },
    {id:"zoning_rent", name:"Zoning as rent-seeking", lane:"housing", r:11,
     note:"Restrictive zoning and minimum parking requirements protect incumbents' property values and convert the housing shortage into a transfer to existing owners (documented economics consensus). The losers are the future residents who never vote because they cannot move in." },

    /* --- ROLL-UP / PRIVATE EQUITY IN PUBLIC SERVICES --- */
    {id:"pe_rollup", name:"Private-equity health roll-ups", lane:"rollup", r:13,
     note:"PE buys hospitals, nursing homes, emergency-room staffing and physician practices, then bills the insurer or state more while staffing falls — documented in studies of acquired hospitals' mortality and cost increases (JAMA/Health Affairs analyses). The complaint is about money, not bad medicine; people notice the money last." },
    {id:"pe_nursing", name:"PE nursing-home chain", lane:"rollup", r:11,
     note:"Chains bought under PE ownership cut staffing, raise risk of infection and wounds; research links them to higher death rates (reported, NYT investigation 2021-25)." },
    {id:"pe_water", name:"PE water & utility holdings", lane:"rollup", r:11,
     note:"Private capital owns water utilities, regional power plants and even zoning-adjacent assets; the returns are engineered with rate rises and deferred maintenance (reported)." },
    {id:"pe_schools", name:"PE in schools & public safety", lane:"rollup", r:10,
     note:"Charter-school operators, school-services contractors, and corrections-tech companies are consolidated by private-equity funds; a teacher shortage becomes an opportunity (reported)." },
    {id:"rollup_hub", name:"Roll-up hub", lane:"rollup", r:12,
     note:"The corporate layer that binds the quiet layers: one fund can hold a hospital, an insurance broker and a staffing firm in the same county. The portfolio's lobbying interest is never disaggregated in any filing." },

    /* --- DATA BROKERS & IDENTITY --- */
    {id:"data_brokers", name:"The data-broker industry", lane:"data", r:13,
     note:"The companies most people never think of: firms like Acxiom, LexisNexis, Equifax, Experian, TransUnion and Datalogix build and sell the inferred lives of almost every adult. Federal law barely regulates consumer data, and government purchase of it bypasses warrants (documented GAO opinions and reporting). Cross-ref: documentary evidence on ICE and DHS purchases." },
    {id:"identity_score", name:"Identity scoring & risk files", lane:"data", r:11,
     note:"Credit scores, 'risk' files and fraud scores are undisclosed, often wrong, and proprietary: no legal right to see the formula. They gate housing, insurance, jobs, and loans (documented CFPB findings)." },
    {id:"data_deals_gov", name:"Government data purchases", lane:"data", r:12,
     note:"ICE, CBP, IRS and state agencies buy commercial data (location, not of-mail, not of-mind) from brokers instead of issuing warrants; the 'buy, don't need a warrant' loophole is the mechanism (documented, ACLU/Georgetown reports). Cross-ref: phone_location, deal_sw_lexis_ice." },
    {id:"data_broker_hub", name:"Data-broker capture hub", lane:"data", r:11,
     note:"The clearest 'no vote required' layer: no hearing, no contract signature visible to the public, just a purchase order to a vendor story." }
  );

  LINKS.push(

    /* --- LINKS --- */
    /* utility & energy */
    {s:"utility_key", t:"capture_hub", type:"legal", grade:"documented", label:"Guaranteed monopoly model as the legal capture baseline"},
    {s:"puc_capture", t:"utility_key", type:"legal", grade:"reported", label:"Commissioners drawn from industry; rate cases over staff objections"},
    {s:"puc_capture", t:"capture_hub", type:"legal", grade:"reported", label:"State PUCs as capture sites"},
    {s:"data_center_grid", t:"puc_capture", type:"money", grade:"reported", label:"Special tariffs and long-term supply deals"},
    {s:"data_center_grid", t:"stargate", type:"money", grade:"reported", label:"AI build-out sharing the grid with ratepayers"},
    {s:"data_center_grid", t:"grid_ai", type:"money", grade:"reported", label:"Same load-growth story, different lens"},
    {s:"ratepayer_bill", t:"utility_key", type:"money", grade:"documented", label:"The mechanism's property: costs land on households"},
    {s:"wildfire_cost", t:"utility_key", type:"legal", grade:"documented", label:"Liability capped and moved to a ratepayer fund"},
    {s:"wildfire_cost", t:"ratepayer_bill", type:"money", grade:"documented", label:"The loss is socialised onto customers"},

    /* insurance & PBMs */
    {s:"pbm", t:"spread_pricing", type:"money", grade:"documented", label:"The core mechanism of PBM economics"},
    {s:"pbm", t:"capture_hub", type:"legal", grade:"reported", label:"Opaque Rebate and spread fees written outside public view"},
    {s:"pbm", t:"pharma_ceos", type:"money", grade:"documented", label:"Upstream and downstream halves of the same price"},
    {s:"insurer_deductible", t:"prior_auth_ai", type:"money", grade:"reported", label:"Automated denials as a profit centre"},
    {s:"insurer_deductible", t:"prior_auth_ai", type:"legal", grade:"reported", label:"Rules and litigation target algorithmic denial"},
    {s:"medicaid_budget", t:"state_legis", type:"money", grade:"documented", label:"Federal money and conditions; state legislature is the handler"},
    {s:"state_capture_hub", t:"medicaid_budget", type:"money", grade:"reported", label:"Where the leverage is actually applied"},

    /* state legislatures */
    {s:"state_legis", t:"model_legislation", type:"social", grade:"documented", label:"Model bills circulated to legislators, passed near-verbatim"},
    {s:"state_legis", t:"state_preemption", type:"legal", grade:"documented", label:"State overriding city law"},
    {s:"state_legis", t:"state_capture_hub", type:"legal", grade:"reported", label:"Where campaign money meets state policy"},
    {s:"model_legislation", t:"capture_hub", type:"legal", grade:"reported", label:"Corporate-drafted model bills"},
    {s:"court_elections", t:"state_capture_hub", type:"money", grade:"reported", label:"Judicial campaign spending, party committees and outside groups"},
    {s:"court_elections", t:"kacsmaryk", type:"doctrine", grade:"reported", label:"Forum shopping and elected judges — the same incentive on a different bench"},

    /* food, agri, water */
    {s:"agri_monopoly", t:"capture_hub", type:"legal", grade:"reported", label:"Four-firm concentration as a quiet monopoly"},
    {s:"agri_monopoly", t:"food_deserts", type:"social", grade:"documented", label:"The supply-chain consequence"},
    {s:"agri_monopoly", t:"antitrust_soft", type:"legal", grade:"documented", label:"Soft antitrust tolerates concentration"},
    {s:"farm_subsidy", t:"agri_monopoly", type:"money", grade:"documented", label:"Payments disproportionately large operators"},
    {s:"water_rights", t:"agri_monopoly", type:"money", grade:"reported", label:"Senior rights traded as assets"},
    {s:"water_rights", t:"food_deserts", type:"money", grade:"reported", label:"Rights outrank local need under prior-appropriation"},
    {s:"poison_capture", t:"state_preemption", type:"legal", grade:"reported", label:"Pesticide pre-emption runs through the same statute machine"},
    {s:"poison_capture", t:"capture_hub", type:"legal", grade:"reported", label:"Industry-funded science in EPA re-registration"},

    /* housing */
    {s:"housing_finance", t:"sfr_reits", type:"money", grade:"documented", label:"Securitised capital enters the single-family market; institutional landlords become top eviction plaintiffs"},
    {s:"housing_finance", t:"capture_hub", type:"legal", grade:"reported", label:"Housing finance as a quiet concentration of power"},
    {s:"land_assemblage", t:"zoning_rent", type:"legal", grade:"reported", label:"Quiet assembly then rezoning"},
    {s:"zoning_rent", t:"state_preemption", type:"legal", grade:"reported", label:"Zoning as incumbent rent-seeking; state pre-emption is its counter-move"},
    {s:"zoning_rent", t:"capture_hub", type:"legal", grade:"reported", label:"The shortage as transfer to existing owners"},

    /* roll-ups */
    {s:"pe_rollup", t:"rollup_hub", type:"money", grade:"reported", label:"The fund's consolidated portfolio"},
    {s:"pe_rollup", t:"pe_nursing", type:"money", grade:"reported", label:"Nursing-home chains under PE ownership"},
    {s:"pe_rollup", t:"pe_water", type:"money", grade:"reported", label:"Utilities and regional power plants"},
    {s:"pe_rollup", t:"pe_schools", type:"money", grade:"reported", label:"Charter operators and school-services contractors"},
    {s:"rollup_hub", t:"capture_hub", type:"money", grade:"reported", label:"One fund, same county — never disaggregated in any filing"},
    {s:"pe_nursing", t:"insurer_deductible", type:"money", grade:"reported", label:"The staffing falls; the complaint and the denial replace it"},

    /* data brokers */
    {s:"data_brokers", t:"identity_score", type:"money", grade:"documented", label:"Scores and risk files built from the broker layer"},
    {s:"data_brokers", t:"data_deals_gov", type:"money", grade:"documented", label:"Government buys the same data to skip warrants"},
    {s:"data_deals_gov", t:"data_broker_hub", type:"money", grade:"documented", label:"No hearing, no visible contract, just purchase orders"},
    {s:"data_broker_hub", t:"capture_hub", type:"legal", grade:"reported", label:"The 'no vote required' layer of capture"},
    {s:"data_deals_gov", t:"deal_sw_lexis_ice", type:"money", grade:"documented", label:"ICE buys lookups in bulk"},
    {s:"data_deals_gov", t:"phone_location_sales", type:"money", grade:"reported", label:"The location-broker market in the same ecosystem"},

    /* Connection to cumulative hubs */
    {s:"rollup_hub", t:"stargate", type:"money", grade:"reported", label:"Data-buildout contracts absorbed by the same capital"},
    {s:"utility_key", t:"agri_monopoly", type:"money", grade:"reported", label:"Monopoly logic shared—both are regulated-rentier models"},
    {s:"state_legis", t:"court_elections", type:"legal", grade:"documented", label:"Legislatures and courts where elections decide the rules"},
    {s:"court_elections", t:"scotus", type:"legal", grade:"reported", label:"State judicial races push the appellate cases that shape national law"},
    {s:"state_legis", t:"votersuppress", type:"legal", grade:"documented", label:"State law is where suppression is actually written"},
    {s:"state_legis", t:"redistrict", type:"legal", grade:"documented", label:"The map is drawn by the state legislature"}
  );

  /* --- NOTE ENRICHMENT on existing hubs (additive only) --- */
  const enrichV18 = {
    "capture_hub": " v18: the unseen layers (utilities, insurers, state legislatures, food, housing, PE roll-ups, data brokers) now attach here as separate capture sites.",
    "state_legis": " v18: also the site of model-legislation circulation and pre-emption of city law.",
    "courts": " v18: state judicial elections and campaign spending attach here (court_elections)."
  };
  for (const id in enrichV18){
    const n = NODES.find(x => x.id === id);
    if (n) n.note += enrichV18[id];
  }

  /* --- SOURCES for the new layer (meta/reference, not news) --- */
  SOURCES.push(
    {t:"USDA — Concentration in food and agriculture", u:"https://www.ers.usda.gov", d:"USDA Economic Research Service concentration and price reports; four-firm concentration data for beef, seed, grocery."},
    {t:"FTC — Pharmacy benefit managers and rebates", u:"https://www.ftc.gov/pharmacy-benefit-managers", d:"FTC's 2025 PBM litigation and interim reports on spread pricing and rebates."},
    {t:"JAMA / Health Affairs — PE ownership and patient outcomes", u:"https://www.healthaffairs.org", d:"Peer-reviewed studies on private-equity hospital acquisition costs and mortality (2020s)."},
    {t:"GAO — Federal data-broker purchases", u:"https://www.gao.gov", d:"GAO reports on agencies buying commercial location/identity data instead of warrant process."}
  );
  /* ============ end ADDENDUM v18 ============ */


  return { LANES, EDGE_COLORS, NODES, LINKS, SOURCES };
})();
