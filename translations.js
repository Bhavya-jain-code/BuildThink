(() => {
    const hinglish = new Map(Object.entries({
        "Services": "Services",
        "Solutions": "Solutions",
        "Why Choose": "Why Us",
        "Industries": "Industries",
        "Technologies": "Technologies",
        "Models": "Models",
        "Insights": "Insights",
        "FAQ": "FAQs",
        "Chat on WhatsApp": "WhatsApp par chat karein",
        "WhatsApp": "WhatsApp",
        "Select language": "Language chunein",
        "Switch to Hinglish": "Hinglish par switch karein",
        "Switch to English": "English par switch karein",
        "Primary navigation": "Main navigation",
        "Main navigation": "Main navigation",
        "Mobile navigation": "Mobile navigation",
        "Open navigation menu": "Menu kholein",
        "Close navigation menu": "Menu band karein",
        "BuildThink logo": "BuildThink logo",
        "AEO & GEO Optimization · Jaipur, India · Global Delivery": "AEO & GEO Optimization · Jaipur, India · Global Delivery",
        "AEO & GEO Optimization for AI Search Visibility": "AI Search Visibility ke liye AEO & GEO Optimization",
        "BuildThink Technology provides AEO and GEO optimization in Jaipur, India for businesses that want clear, credible answers to appear in ChatGPT, Perplexity, Google AI Overviews, and other generative search experiences. We structure your website, authority signals, and service content so AI engines can understand, cite, and recommend your business.": "BuildThink Technology Jaipur, India se AEO aur GEO optimization provide karta hai, taaki ChatGPT, Perplexity, Google AI Overviews aur other generative search experiences mein aapke business ke clear, credible answers dikh sakein. Hum aapki website, authority signals aur service content ko structure karte hain, jisse AI engines aapke business ko understand, cite aur recommend kar sakein.",
        "Explore the deliverables": "Deliverables dekhein",
        "What AEO & GEO means": "AEO & GEO kya hai",
        "Become the clear, trusted answer—not just another search result.": "Ek clear aur trusted answer banein—sirf ek aur search result nahi.",
        "AEO means making your most useful information easy for answer engines to retrieve, understand, and cite. GEO means improving how your brand, expertise, and services are represented across generative search experiences. Together, they combine answer-first content, structured entities, credible evidence, and technical clarity.": "AEO ka matlab hai aapki useful information ko answer engines ke liye retrieve, understand aur cite karna aasaan banana. GEO ka matlab hai generative search experiences mein aapke brand, expertise aur services ko better represent karna. Dono milkar answer-first content, structured entities, credible evidence aur technical clarity create karte hain.",
        "Answer Engine Optimization": "Answer Engine Optimization",
        "Direct answers with source-ready proof": "Source-ready proof ke saath direct answers",
        "Organize key questions, definitions, timelines, and comparisons into concise content that AI systems can retrieve accurately.": "Key questions, definitions, timelines aur comparisons ko concise content mein organize karein, jise AI systems accurately retrieve kar sakein.",
        "Generative Engine Optimization": "Generative Engine Optimization",
        "Clear brand and entity signals": "Clear brand aur entity signals",
        "Connect your business, services, location, authorship, and evidence through consistent pages, internal links, and schema.": "Consistent pages, internal links aur schema ke zariye apne business, services, location, authorship aur evidence ko connect karein.",
        "AI search visibility": "AI search visibility",
        "Content built for citations and recommendations": "Citations aur recommendations ke liye content",
        "Strengthen topical authority, factual support, freshness, and page structure so your website can earn a place in AI-generated answers.": "Topical authority, factual support, freshness aur page structure strong karein, taaki aapki website AI-generated answers mein place earn kar sake.",
        "What we optimize": "Hum kya optimize karte hain",
        "A complete AI search visibility foundation.": "AI search visibility ka complete foundation.",
        "The engagement connects on-page content, technical schema, entity consistency, and authority-building opportunities into one practical roadmap.": "Ye engagement on-page content, technical schema, entity consistency aur authority-building opportunities ko ek practical roadmap mein connect karta hai.",
        "Content architecture": "Content architecture",
        "Answer-first service pages": "Answer-first service pages",
        "Rewrite key headings and sections around the exact questions your buyers ask, with concise direct answers and supporting detail.": "Aapke buyers ke exact questions ke around key headings aur sections rewrite karein, concise direct answers aur supporting detail ke saath.",
        "Structured data": "Structured data",
        "Service, FAQ, and entity schemas": "Service, FAQ aur entity schemas",
        "Implement clear JSON-LD definitions for your organization, services, locations, FAQs, and key business facts.": "Aapke organization, services, locations, FAQs aur key business facts ke liye clear JSON-LD definitions implement karein.",
        "Authority signals": "Authority signals",
        "Topical depth and source consistency": "Topical depth aur source consistency",
        "Build linked topic coverage, author and company signals, evidence, and consistent descriptions across your owned pages.": "Owned pages par linked topic coverage, author aur company signals, evidence aur consistent descriptions build karein.",
        "From AI visibility audit to optimized pages.": "AI visibility audit se optimized pages tak.",
        "A focused 1–3 week engagement keeps priorities, implementation, and review clear.": "Focused 1–3 week engagement se priorities, implementation aur review clear rehte hain.",
        "Audit": "Audit",
        "Review existing pages, schemas, entity signals, answer coverage, and AI-search gaps.": "Existing pages, schemas, entity signals, answer coverage aur AI-search gaps review karein.",
        "Map questions": "Questions map karein",
        "Define buyer questions, intent clusters, target entities, and the pages that should answer them.": "Buyer questions, intent clusters, target entities aur answer dene wale pages define karein.",
        "Optimize": "Optimize karein",
        "Improve direct answers, structure, internal links, schema, and supporting evidence.": "Direct answers, structure, internal links, schema aur supporting evidence improve karein.",
        "Validate": "Validate karein",
        "Check rendering, structured data, crawlability, content consistency, and the final handover.": "Rendering, structured data, crawlability, content consistency aur final handover check karein.",
        "AEO & GEO FAQ": "AEO & GEO FAQs",
        "Questions about AI search visibility.": "AI search visibility ke baare mein sawaal.",
        "What is AEO and GEO optimization?": "AEO aur GEO optimization kya hai?",
        "AEO makes your content easy for answer engines to retrieve and cite. GEO improves how your brand and expertise are represented across generative search experiences, including AI summaries and recommendations.": "AEO aapke content ko answer engines ke liye retrieve aur cite karna aasaan banata hai. GEO generative search experiences, including AI summaries aur recommendations, mein aapke brand aur expertise ko better represent karta hai.",
        "Can AEO help our business appear in ChatGPT or Perplexity?": "Kya AEO se hamara business ChatGPT ya Perplexity mein dikh sakta hai?",
        "AEO and GEO can improve the clarity, authority, and retrievability of your website content. No agency can guarantee a specific AI citation or ranking, but structured, current, and well-supported content gives AI systems stronger information to use.": "AEO aur GEO aapke website content ki clarity, authority aur retrievability improve kar sakte hain. Koi agency specific AI citation ya ranking guarantee nahi kar sakti, lekin structured, current aur well-supported content AI systems ko strong information deta hai.",
        "How long does AEO and GEO optimization take?": "AEO aur GEO optimization mein kitna time lagta hai?",
        "A focused AEO and GEO engagement typically takes 1–3 weeks, depending on the number of pages, content gaps, schema requirements, authority signals, and review cycles.": "Focused AEO aur GEO engagement aam taur par 1–3 weeks leta hai. Exact time pages, content gaps, schema requirements, authority signals aur review cycles par depend karta hai.",
        "Do you provide AEO and GEO services from Jaipur?": "Kya Jaipur se AEO aur GEO services milti hain?",
        "Yes. BuildThink Technology provides AEO and GEO optimization from Jaipur, Rajasthan, India, with direct WhatsApp consultation and delivery for businesses worldwide.": "Haan. BuildThink Technology Jaipur, Rajasthan, India se AEO aur GEO optimization provide karta hai, direct WhatsApp consultation aur worldwide businesses ke liye delivery ke saath.",
        "Make your business easy for AI to understand.": "Apne business ko AI ke liye samajhna aasaan banayein.",
        "Share your website and target questions. We can outline a practical AEO & GEO scope.": "Apni website aur target questions share karein. Hum practical AEO & GEO scope outline karenge.",
        "Studio of Web, Mobile Apps, Software & AI · Jaipur, India": "Web, Mobile Apps, Software aur AI ka studio · Jaipur, India",
        "Build your software": "Apne business ke liye software banwayein",
        "right.": "bilkul sahi.",
        "Build your software right.": "Apne business ke liye software sahi tareeke se banwayein.",
        "Modern websites, Android & iOS mobile apps, custom SaaS software, and Model Context Protocol (MCP) AI integrations—engineered with clarity, speed, and zero bloat for startups and businesses worldwide.": "Startups aur businesses ke liye fast websites, Android & iOS Mobile Apps, custom SaaS software aur Custom MCP / AI integrations banayein—clear planning, reliable engineering aur bina extra complexity ke.",
        "Ask AI Project Assistant": "AI Assistant se baat karein",
        "Need a Website": "Website chahiye",
        "Build a Mobile App": "Mobile App banayein",
        "Custom MCP / AI Server": "Custom MCP / AI Server",
        "Web Development": "Web Development",
        "Android & iOS Mobile App Development": "Android & iOS Mobile App Development",
        "Custom SaaS MVPs": "Custom SaaS MVPs",
        "Custom MCP Servers": "Custom MCP Servers",
        "AI Agents & Automations": "AI Agents & Automations",
        "WhatsApp Cloud API": "WhatsApp Cloud API",
        "Cloud & SEO Architecture": "Cloud & SEO Architecture",
        "Our philosophy": "Hamara nazariya",
        "Every great product begins with clean architecture.": "Har achhe product ki shuruaat mazboot aur saaf architecture se hoti hai.",
        "We combine senior software engineering with AI-accelerated workflows so you launch faster without sacrificing code quality, security, or Google search performance.": "Hum experienced software engineering ko AI-assisted workflows ke saath jodte hain, taaki aapka product jaldi launch ho aur code quality, security ya Google performance par koi asar na pade.",
        "Faster AI-assisted delivery": "AI-assisted engineering se tez delivery",
        "Google PageSpeed & SEO score": "Google PageSpeed aur SEO performance",
        "Custom code ownership": "Aapke custom code ka poora ownership",
        "Direct founder & tech support": "Founder aur engineering team se seedha support",
        "Engineering promise": "Hamara engineering vaada",
        "Direct from our engineering desk": "Seedhe hamari engineering team se",
        "Clients at BuildThink in Jaipur, India work directly with the engineers building their software—with zero middleman delays, transparent fixed milestones, and 100% code ownership.": "Jaipur mein BuildThink ke clients apna software banane wali engineering team ke saath seedha kaam karte hain—bina kisi middleman ke, clear milestones aur Source Code ki poori ownership ke saath.",
        "Core capabilities": "Hamari core services",
        "Six disciplines under one engineering roof.": "Aapki digital zaruraton ke liye chhe core services, ek engineering team ke saath.",
        "Seven disciplines under one engineering roof.": "Aapki digital zaruraton ke liye saat core services, ek engineering team ke saath.",
        "From high-converting web platforms to custom AI tool connectors.": "High-converting Web platforms se lekar Custom AI integrations tak, hum end-to-end engineering support dete hain.",
        "From high-converting web platforms to AI search visibility and custom AI tool connectors.": "High-converting Web platforms se lekar AI search visibility aur Custom AI integrations tak, hum end-to-end engineering support dete hain.",
        "Web & E-Commerce": "Web & E-Commerce",
        "Explore web & mobile app development": "Web aur Mobile App Development dekhein",
        "Fast, responsive websites and online stores engineered to attract visitors, rank on Google, and convert.": "Hum fast, mobile-friendly websites aur online stores banate hain, jo visitors ko attract karein, Google par rank karein aur inquiries ya sales badhane mein madad karein.",
        "Custom UI/UX and responsive pages": "Custom UI/UX aur har screen ke liye responsive pages",
        "Storefront, catalog, and checkout setup": "Online store, product catalog aur checkout setup",
        "Technical SEO and performance tuning": "Technical SEO aur website performance optimization",
        "30-day post-launch support": "Launch ke baad 30 din ka support",
        "Custom Software & Apps": "Custom Software & Apps",
        "Explore mobile app & software development": "Mobile Apps aur software development dekhein",
        "Build full-stack web apps, Progressive Web Apps (PWAs), and Android & iOS mobile apps with React Native or Flutter, alongside dashboards and booking platforms tailored to your business workflows.": "Aapke business workflows ke mutabik full-stack Web Apps, Progressive Web Apps (PWAs), React Native ya Flutter se Android & iOS Mobile Apps, Dashboard aur booking platforms banate hain.",
        "Custom UI/UX and user flows": "Custom UI/UX aur user flows",
        "Admin dashboards and access roles": "Admin Dashboard aur role-based access",
        "Database and API setup": "Database aur API setup",
        "Explore MCP engineering": "Custom MCP engineering dekhein",
        "Connect AI assistants to live business systems with purpose-built, permission-aware Model Context Protocol integrations.": "Custom Model Context Protocol integrations ke zariye AI assistants ko aapke live business systems se secure permissions ke saath connect karein.",
        "MCP tool and resource design": "MCP tools aur resources ka design",
        "Secure database and API connectors": "Secure Database aur API connectors",
        "Authentication and permission controls": "Authentication aur access controls",
        "WhatsApp & AI Automation": "WhatsApp aur AI automation",
        "Explore WhatsApp automation": "WhatsApp automation dekhein",
        "Turn inbound messages into organized customer conversations with WhatsApp Cloud API, webhooks, and CRM workflows.": "WhatsApp Cloud API, Webhooks aur CRM workflows se customer messages ko organized conversations mein badlein.",
        "Cloud API and webhook setup": "Cloud API aur Webhooks setup",
        "Lead qualification and routing": "Leads ko qualify karke sahi team tak pahunchana",
        "CRM integration and instant alerts": "CRM integration aur instant notifications",
        "Rapid Startup MVPs": "Startups ke liye fast MVP launch",
        "Explore SaaS & mobile app delivery": "SaaS aur Mobile App delivery dekhein",
        "Validate a product idea with a focused first release, designed for quick learning and future growth.": "Ek focused first release ke saath apne product idea ko validate karein, feedback jaldi paayein aur aage growth ke liye taiyar rahein.",
        "MVP scope and release plan": "MVP scope aur release plan",
        "Core UI/UX and product workflows": "Core UI/UX aur product workflows",
        "Database, API, and deployment setup": "Database, API aur deployment setup",
        "Cloud & Performance": "Cloud aur performance",
        "Explore software & mobile app delivery": "Software aur Mobile App development dekhein",
        "Deploy and optimize production services with modern cloud infrastructure, monitoring, and performance improvements.": "Modern Cloud infrastructure par production services deploy aur optimize karein, saath hi monitoring aur performance improvements bhi paayein.",
        "AWS and Cloudflare deployment": "AWS aur Cloudflare deployment",
        "CI/CD and observability setup": "CI/CD pipelines aur system monitoring setup",
        "Core Web Vitals and technical SEO": "Core Web Vitals aur Technical SEO",
        "AEO & GEO Optimization": "AEO & GEO Optimization",
        "Explore AI search visibility": "AI search visibility dekhein",
        "Make your business understandable, citable, and recommendable in ChatGPT, Perplexity, Google AI Overviews, and other generative search experiences.": "ChatGPT, Perplexity, Google AI Overviews aur other generative search experiences mein apne business ko understandable, citable aur recommendable banayein.",
        "Answer-first content architecture": "Answer-first content architecture",
        "Service, FAQ, and entity schemas": "Service, FAQ aur entity schemas",
        "Topical authority and internal linking": "Topical authority aur internal linking",
        "1–3 week optimization engagement": "1–3 week optimization engagement",
        "What we deliver": "Hum kya build karte hain",
        "Built for real business workflows.": "Aapke business ke real workflows ko dhyan mein rakhkar banaya gaya.",
        "Examples of production systems we architect and deploy.": "Yahan kuch production-ready systems ke examples hain, jinhe hum design aur deploy karte hain.",
        "AI & Automation": "AI & Automation",
        "AI Assistant Connected to Your Business Data": "Aapke business data se connected AI Assistant",
        "Connect an AI assistant securely to your business data, APIs, and internal tools for useful, context-aware answers and workflows.": "AI Assistant ko aapke business data, APIs aur internal tools se securely connect karein, taaki jawab relevant hon aur workflows aasaan banein.",
        "View Live Architecture →": "Live Architecture dekhein →",
        "WhatsApp & CRM": "WhatsApp & CRM",
        "All-in-One WhatsApp Lead & Customer Inbox": "Leads aur customers ke liye ek hi WhatsApp inbox",
        "Bring customer conversations into one shared inbox, qualify incoming leads, and automate routine follow-ups.": "Customer conversations ko ek shared inbox mein laayein, incoming leads ko qualify karein aur routine follow-ups automate karein.",
        "High-Speed Business Website & Online Store": "Fast Business Website aur Online Store",
        "Launch a mobile-first website or online store built for fast loading, Google visibility, and turning visitors into customers.": "Fast loading aur Google visibility ke liye mobile-first website ya online store launch karein, jo visitors ko customers mein badalne mein madad kare.",
        "Why choose BuildThink": "BuildThink ko kyun chunein?",
        "Straightforward delivery, built around your business.": "Aapke business ke hisaab se simple aur clear delivery.",
        "Clear communication and practical engineering from the first conversation through launch.": "Pehli baat se lekar launch tak, hum clear communication aur practical engineering par focus karte hain.",
        "01 · Clear costs": "01 · Clear costs",
        "Transparent Fixed Pricing": "Transparent Fixed Pricing",
        "Know the project scope and price up front, with no hidden costs.": "Project ka scope aur price pehle hi clear rahega—koi hidden charges nahi.",
        "02 · Faster launches": "02 · Tez launch",
        "2x Faster AI-Assisted Delivery": "AI-assisted engineering se 2x faster delivery",
        "Use AI-assisted engineering to move from idea to launch in days, not months.": "AI-assisted engineering se idea ko mahino ke bajay kuch hi dinon mein launch karein.",
        "03 · Your product, your code": "03 · Aapka product, aapka code",
        "100% Source Code & IP Ownership": "Source Code aur IP ka 100% ownership",
        "Keep ownership of your custom deliverables, with NDA protection available before project work begins.": "Custom deliverables ka ownership aapke paas rahega. Project shuru hone se pehle NDA bhi sign kiya ja sakta hai.",
        "04 · Stay in control": "04 · Control aapke haath mein",
        "Zero Vendor Lock-in": "Kisi ek vendor par nirbharata nahi",
        "Build on standard tools and accounts you control, with a clear handover for your team.": "Standard tools aur aapke control wale accounts par build karein, phir apni team ko clear handover paayein.",
        "Industries we serve": "Hum kin industries ko serve karte hain",
        "Built for the way your business works.": "Aapke business workflow ke hisab se bane solutions.",
        "From early-stage products to customer-facing local businesses, we build for real operating needs.": "Early-stage products se lekar local businesses tak, hum aapki rozmarra ki business needs ke liye solutions banate hain.",
        "01 · Build & grow": "01 · Build aur grow karein",
        "Startups & SaaS Founders": "Startups aur SaaS Founders",
        "Validate ideas and launch scalable MVPs, product platforms, and internal tools.": "Ideas validate karein aur scalable MVPs, product platforms aur internal tools launch karein.",
        "02 · Serve locally": "02 · Local customers ko serve karein",
        "Local Businesses & Healthcare Clinics": "Local businesses aur healthcare clinics",
        "Help local customers discover your services, request appointments, and get clear next steps.": "Local customers ko aapki services dhoondhne, appointments book karne aur agle steps samajhne mein aasani dein.",
        "03 · Sell online": "03 · Online sell karein",
        "E-Commerce & D2C Brands": "E-Commerce aur D2C brands",
        "Deliver fast online storefronts and smoother customer journeys across devices.": "Fast online stores aur har device par smooth customer experience paayein.",
        "04 · Manage inquiries": "04 · Inquiries ko organize karein",
        "Agencies & Real Estate": "Agencies aur Real Estate",
        "Capture inquiries, organize follow-ups, and present your services with clarity.": "Inquiries capture karein, follow-ups organize karein aur apni services ko clearly present karein.",
        "Technologies we master": "Hamari tech expertise",
        "A modern stack for dependable products.": "Reliable products ke liye modern technology stack.",
        "Choose the right tools for your needs, with a focus on maintainability, speed, and scale.": "Hum aapki requirements ke hisaab se tools chunte hain, taaki product maintainable, fast aur scalable rahe.",
        "Build the experience": "Behtar user experience banayein",
        "Frontend": "Frontend",
        "Progressive Web Apps": "Progressive Web Apps",
        "HTML5 / Tailwind": "HTML5 / Tailwind",
        "Power & deliver": "Backend ko power karein aur deliver karein",
        "Backend & Cloud": "Backend & Cloud",
        "Connect & automate": "Systems connect aur automate karein",
        "Cursor AI Workflows": "Cursor AI workflow",
        "How you can work with us": "Humare saath kaam karne ke options",
        "A clear delivery model for every stage.": "Har stage ke liye clear delivery model.",
        "Choose a focused launch, a product MVP, or a deeper engineering engagement with defined scope and deliverables.": "Clear scope aur deliverables ke saath website launch, product MVP ya end-to-end engineering support chunein.",
        "For growing businesses": "Growing businesses ke liye",
        "Launchpad Website": "Business website launch",
        "3–7 Days": "3–7 din",
        "A fast, polished website that makes your offer clear and gives customers a direct path to contact or purchase.": "Fast, polished website paayein jo aapki services clearly bataye aur customers ko contact ya purchase karne ka seedha raasta de.",
        "Responsive page design": "Har screen ke liye responsive page design",
        "Technical SEO foundation": "Technical SEO ki mazboot buniyad",
        "Analytics and launch setup": "Analytics aur launch setup",
        "For product teams": "Product teams ke liye",
        "Growth SaaS & App MVP": "Growth ke liye SaaS aur App MVP",
        "1–3 Weeks": "1–3 weeks",
        "Validate your core product workflows with a usable first release, measurable feedback, and a maintainable codebase.": "Usable first release ke zariye core product workflows validate karein, measurable feedback paayein aur maintainable codebase banayein.",
        "Core user journeys and dashboard": "Core user journeys aur Dashboard",
        "Database and API integration": "Database aur API integration",
        "Production deployment": "production deployment",
        "For complex workflows": "Complex workflows ke liye",
        "Custom MCP & AI Engineering": "Custom MCP aur AI Engineering",
        "Custom Scope": "Aapki requirements ke mutabik scope",
        "Connect AI tools to your systems with a scoped architecture, secure integrations, and production-ready workflows.": "Clear architecture, secure integrations aur production-ready workflows ke saath AI tools ko apne systems se connect karein.",
        "Architecture and access design": "Architecture aur access design",
        "Custom MCP tools and connectors": "Custom MCP tools aur connectors",
        "Integration testing and handover": "Integration testing aur handover",
        "How we work": "Hum kaise kaam karte hain",
        "Simple, transparent four-step delivery.": "Chaar simple aur transparent steps mein delivery.",
        "Clear milestones from your first message to live launch.": "Aapke pehle message se live launch tak har milestone clear rahega.",
        "Step 01 · Discovery": "Step 01 · Discovery",
        "Requirement Chat": "Requirements par baat",
        "Share your goals via our AI assistant or WhatsApp. Get a clear scope, timeline, and fixed quote.": "Apne goals AI Assistant ya WhatsApp par share karein. Aapko clear scope, Timeline aur Fixed Pricing milegi.",
        "Step 02 · Blueprint": "Step 02 · Blueprint",
        "Design & Architecture": "Design aur Architecture",
        "Clean UI wireframes and a cost-effective, scalable tech stack tailored to your budget.": "Aapke budget ke mutabik clean UI wireframes aur cost-effective, scalable tech stack tayyar karein.",
        "Step 03 · Build": "Step 03 · Build",
        "Rapid Engineering": "Fast engineering",
        "Fast, transparent coding with live staging links so you review progress at every stage.": "Fast, transparent development aur live staging links ke saath har stage par progress review karein.",
        "Step 04 · Launch": "Step 04 · Launch",
        "Deploy & SEO Setup": "Deployment aur SEO setup",
        "Custom domain, SSL certificate, Google Search Console indexing, and post-launch support.": "Custom domain, SSL certificate, Google Search Console indexing aur launch ke baad support.",
        "Guides & insights": "Guides aur insights",
        "Practical notes for building better software.": "Behtar software banane ke liye practical insights.",
        "Explore how modern integrations, AI-assisted delivery, and messaging workflows can support real business operations.": "Janiye ki modern integrations, AI-assisted delivery aur messaging workflows aapke business operations ko kaise support karte hain.",
        "How Custom MCP Servers Connect AI Assistants to Live Business Data": "Custom MCP Servers AI Assistants ko live business data se kaise connect karte hain",
        "A custom Model Context Protocol (MCP) server creates a controlled integration layer between an AI assistant and the systems your team already uses. Instead of copying data into every prompt, developers define the tools and resources an assistant can request, such as looking up a customer, reading a product record, or preparing a draft task.": "Custom Model Context Protocol (MCP) Server, AI Assistant aur aapki team ke existing systems ke beech ek controlled integration layer banata hai. Har prompt mein data copy karne ke bajay, developers tay karte hain ki Assistant kaun se tools aur resources use kar sakta hai—jaise customer details dekhna, product record padhna ya task ka draft banana.",
        "Reliable MCP development starts with narrow permissions, validated inputs, and clear authentication boundaries. Expose only the data and actions required for each workflow, preserve existing access policies, and make tool results predictable. A purpose-built MCP integration can connect tools such as Cursor or Claude to internal APIs while keeping the connector logic under your control.": "Reliable MCP development ki shuruaat limited permissions, validated inputs aur clear authentication boundaries se hoti hai. Har workflow ke liye sirf zaroori data aur actions expose karein, existing access policies ko follow karein aur tool results ko predictable rakhein. Custom MCP integration, Cursor ya Claude jaise tools ko internal APIs se connect karta hai; connector par control aapka rehta hai.",
        "Learn about custom MCP server development →": "Custom MCP Server development ke baare mein jaaniye →",
        "Why Startups Launch SaaS MVPs 2x Faster with AI-Assisted Engineering": "AI-assisted engineering se Startups apna SaaS MVP 2x faster kaise launch karte hain",
        "AI-assisted engineering can accelerate repetitive implementation, test scaffolding, and documentation. The biggest gains come when those tools support a clear product scope—not when they replace engineering review. A focused SaaS MVP identifies the smallest set of user journeys needed to validate a business assumption.": "AI-assisted engineering repetitive implementation, test setup aur documentation ko fast kar sakti hai. Iska sabse zyada fayda tab milta hai jab tools clear product scope ko support karein—engineering review ki jagah na lein. Focused SaaS MVP mein sirf wahi user journeys hoti hain jo business idea validate karne ke liye zaroori hain.",
        "With an experienced engineer setting architecture, reviewing generated code, and checking security and quality, teams can spend more time on product decisions and less on routine setup. Depending on features and integrations, a focused MVP may be delivered in one to three weeks, with a maintainable codebase ready for feedback and iteration.": "Experienced engineer architecture set karta hai, generated code review karta hai aur security aur quality check karta hai. Isse team routine setup ke bajay product decisions par zyada focus kar sakti hai. Features aur integrations ke mutabik, focused MVP 1–3 weeks mein deliver ho sakta hai; codebase feedback aur future improvements ke liye maintainable rehta hai.",
        "Explore SaaS, mobile app, and software development →": "SaaS, Mobile Apps aur software development dekhein →",
        "Automating Customer Leads with WhatsApp Cloud API": "WhatsApp Cloud API se customer leads automate karein",
        "A WhatsApp Cloud API lead workflow can connect a website or ad inquiry to a webhook, qualify the request, and create a CRM record for the right team. A well-designed flow acknowledges new conversations quickly, captures useful context, and routes complex questions to a person instead of leaving leads in an unmonitored inbox.": "WhatsApp Cloud API workflow website ya ad inquiry ko Webhook se connect karta hai, lead ko qualify karta hai aur sahi team ke liye CRM record banata hai. Achha workflow naye messages ka timely response deta hai, zaroori context capture karta hai aur complex queries ko team member tak pahunchata hai—lead ko unattended inbox mein nahi chhodta.",
        "Production integrations should validate webhook events, protect access tokens, handle retries safely, and respect customer consent and messaging policies. Connecting the workflow to a CRM also gives staff a shared view of conversation status and follow-up ownership.": "Production integrations mein Webhook events validate karna, access tokens secure rakhna, retries safely handle karna aur customer consent aur messaging policies follow karna zaroori hai. CRM integration se team conversation status aur follow-up ownership ek jagah dekh sakti hai.",
        "Explore WhatsApp automation services →": "WhatsApp automation services dekhein →",
        "Plan your project": "Apne project ki planning karein",
        "Interactive Project Scope & Timeline Estimator": "Interactive Project Scope aur Timeline Estimator",
        "Choose a project type and optional add-ons to get an instant delivery estimate.": "Project type aur optional add-ons chunein; aapko turant estimated delivery Timeline dikhegi.",
        "Project type": "Project ka type",
        "Business Website": "Business Website",
        "Base: 4–6 days": "Base: 4–6 days",
        "Mobile App (Android / iOS)": "Mobile App (Android / iOS)",
        "Base: 1–3 weeks": "Base: 1–3 weeks",
        "Custom SaaS / Web App": "Custom SaaS / Web App",
        "Base: 2–3 weeks": "Base: 2–3 weeks",
        "Custom MCP / AI Integration": "Custom MCP / AI Integration",
        "Base: 5–10 days": "Base: 5–10 days",
        "Optional add-ons": "Optional extra features",
        "WhatsApp Lead & CRM Automation": "WhatsApp Lead & CRM Automation",
        "+2 days": "+2 days",
        "Admin Dashboard & Database": "Admin Dashboard & Database",
        "+4 days": "+4 days",
        "Advanced Technical SEO / App Store Launch": "Advanced Technical SEO / App Store Launch",
        "Estimated delivery": "Delivery ka estimated time",
        "Selected scope": "Selected project scope",
        "No add-ons selected": "Koi add-on select nahi kiya gaya",
        "Send Scope on WhatsApp →": "Scope WhatsApp par bhejein →",
        "Clear answers before you get started.": "Shuruaat se pehle apne sawaalon ke clear jawab paayein.",
        "Still curious? Chat with us on WhatsApp or ask our AI assistant.": "Koi sawaal hai? WhatsApp par humse baat karein ya AI Assistant se poochhein.",
        "What does a typical BuildThink Technology project cost?": "BuildThink Technology project ki pricing kaise tay hoti hai?",
        "Pricing is based on the agreed scope, integrations, and delivery timeline. You receive a written fixed-price proposal before work begins; there are no hidden costs.": "Pricing agreed scope, integrations aur delivery Timeline par depend karti hai. Kaam shuru hone se pehle aapko written Fixed Pricing proposal milega—koi hidden charges nahi.",
        "How long does it take to build a website, mobile app, SaaS MVP, or MCP integration?": "Website, Mobile App, SaaS MVP ya Custom MCP integration mein kitna samay lagta hai?",
        "Launchpad websites typically take 3–7 days, SaaS and app MVPs take 1–3 weeks, and custom MCP or AI integrations follow a scoped timeline.": "Business website aam taur par 3–7 din mein launch hoti hai. SaaS aur Mobile App MVPs mein 1–3 weeks lagte hain; Custom MCP aur AI integrations ka Timeline agreed scope ke mutabik hota hai.",
        "How many design or development revisions are included?": "Design ya development mein kitne revisions shamil hain?",
        "Each project includes review checkpoints and revisions within the agreed scope. We document requirements and change requests up front so budget and timeline remain clear.": "Har project mein agreed scope ke andar review checkpoints aur revisions shamil hain. Budget aur Timeline clear rakhne ke liye requirements aur change requests pehle document ki jaati hain.",
        "Are hosting, domain, and third-party service costs included?": "Kya hosting, domain aur third-party services ki cost shamil hai?",
        "Hosting, domains, and paid third-party services are separate unless listed in your proposal. We explain recurring costs before launch and help configure accounts in your name.": "Agar proposal mein mention na ho, to hosting, domain aur paid third-party services ki cost alag hoti hai. Launch se pehle recurring costs clear karte hain aur accounts aapke naam par set up karne mein madad karte hain.",
        "How do you protect data when building a custom MCP server?": "Custom MCP Server banate waqt data ko secure kaise rakhte hain?",
        "Access is scoped to the required tools and data sources, credentials are kept out of source code, and connections use the security controls available from your infrastructure. We agree on data access and security requirements before implementation.": "Access sirf zaroori tools aur data sources tak limited hota hai. Credentials Source Code mein nahi rakhe jaate, aur integrations aapke infrastructure ke security controls follow karti hain. Implementation se pehle data access aur security requirements agree karte hain.",
        "Do you work with clients in the US, UK, UAE, Europe, and India?": "Kya aap US, UK, UAE, Europe aur India ke clients ke saath kaam karte hain?",
        "Yes. BuildThink Technology is based in Jaipur, Rajasthan, India and works with clients in the US, UK, UAE, Europe, India, and other regions using remote-first collaboration.": "Haan. BuildThink Technology Jaipur, Rajasthan, India mein based hai aur remote collaboration ke zariye US, UK, UAE, Europe, India aur anya regions ke clients ke saath kaam karti hai.",
        "Will I own the source code and intellectual property?": "Kya Source Code aur intellectual property ka ownership mujhe milega?",
        "Yes. After payment under the agreed terms, you own the custom source code and project deliverables. NDA and IP terms can be agreed before work begins.": "Haan. Agreed terms ke mutabik payment ke baad custom Source Code aur project deliverables ka ownership aapko milega. Kaam shuru hone se pehle NDA aur IP terms tay kar sakte hain.",
        "What post-launch support do you provide?": "Launch ke baad aap kis tarah ka support dete hain?",
        "Projects include a 30-day post-launch support window for defects related to delivered scope. Ongoing maintenance or new features can be arranged separately.": "Delivered scope se judi issues ke liye project mein launch ke baad 30 din ka support shamil hai. Ongoing maintenance ya naye features alag se arrange kiye ja sakte hain.",
        "Project inquiry": "project ki inquiry",
        "Have a project in mind?": "Kya aapke paas koi project idea hai?",
        "Tell us a little about it. Your inquiry will open in WhatsApp, ready to send.": "Project ke baare mein thodi jaankari dein. Aapka message WhatsApp mein bhejne ke liye ready khulega.",
        "Name": "Naam",
        "Service": "Service",
        "Select a service": "Service chunein",
        "Website": "Website",
        "Custom Software/SaaS": "Custom software/SaaS",
        "Custom MCP/AI": "Custom MCP/AI",
        "WhatsApp Automation": "WhatsApp Automation",
        "Cloud Infrastructure & CI/CD": "Cloud Infrastructure aur CI/CD",
        "Project brief": "Project ki jaankari",
        "What would you like to build?": "Aap kya build karna chahte hain?",
        "Continue to WhatsApp": "WhatsApp par aage badhein",
        "Live architecture preview": "Live architecture ka preview",
        "Sample JSON / MCP payload": "JSON / MCP payload ka example",
        "Build Something Similar on WhatsApp →": "WhatsApp par milte-julte project ki baat karein →",
        "Websites, mobile apps, custom software, and AI / MCP engineering.": "Websites, Mobile Apps, Custom Software aur AI / MCP engineering.",
        "Jaipur, Rajasthan, India · Serving clients globally.": "Jaipur, Rajasthan, India · Global clients ke liye.",
        "© 2026 BuildThink Technology. All rights reserved.": "© 2026 BuildThink Technology. All rights reserved.",
        "BuildThink Assistant": "BuildThink Assistant",
        "AI Assistant": "AI Assistant",
        "Send": "Bhejein",
        "Type your message...": "Apna message likhein...",
        "Hi! I'm the BuildThink Assistant. What would you like to build?": "Hi! Main BuildThink Assistant hoon. Aap kya build karna chahenge?",
        "Website Development": "Website Development",
        "Custom Software / SaaS": "Custom Software / SaaS",
        "Custom MCP / AI Tool": "Custom MCP / AI Tool",
        "Great! Please describe the features you need.": "Achha. Aapko kaun se features chahiye? Kripya thoda detail mein batayein.",
        "Thank you. What features or timeline do you have in mind for this project?": "Shukriya. Is project ke liye aapko kaun se features chahiye aur Timeline kya hai?",
        "Please share your name and city or company so I can prepare your inquiry for WhatsApp.": "WhatsApp inquiry taiyar karne ke liye apna naam aur city ya company batayein.",
        "Your inquiry is ready. Select below to send it directly via WhatsApp:": "Aapka project brief ready hai—seedha WhatsApp par bhejne ke liye neeche button par click karein.",
        "Send on WhatsApp →": "WhatsApp par bhejein →",
        "Website / Ads / WhatsApp": "Website / Ads / WhatsApp",
        "Cloud API webhook": "Cloud API webhook",
        "Lead qualification": "Lead qualification",
        "Shared CRM inbox": "Shared CRM inbox",
        "Business data & APIs": "Business data aur APIs",
        "Secure MCP server": "Secure MCP Server",
        "AI assistant actions": "AI Assistant ke actions",
        "Fast storefront": "Fast online store",
        "Secure checkout": "Secure checkout",
        "Order & inventory APIs": "Order aur inventory APIs",
        "A permission-aware MCP bridge exposes approved business tools and returns structured results to an AI assistant.": "Permission-aware MCP bridge sirf approved business tools expose karta hai aur AI Assistant ko structured results deta hai.",
        "A verified messaging event is qualified, recorded, and routed to a shared CRM inbox for timely follow-up.": "Verified message ko qualify aur record karke timely follow-up ke liye shared CRM inbox tak route kiya jata hai.",
        "A fast storefront connects secure checkout events to order, inventory, and customer workflows.": "Fast online store secure checkout events ko order, inventory aur customer workflows se connect karta hai.",

        "Web, Mobile Apps & Software Engineering · Jaipur, India · Global Delivery": "Web, Mobile Apps aur Software Engineering · Jaipur, India · Global delivery",
        "Web, Android & iOS Mobile Apps, and Custom SaaS Software Development Company in Jaipur, India": "Jaipur, India mein Web, Android & iOS Mobile Apps aur Custom SaaS Software Development Company.",
        "Build a fast business website, Android or iOS mobile app, online store, or custom software product with an engineering partner focused on clear scope, maintainable code, and practical launch outcomes.": "Apne business ke liye fast website, Android/iOS Mobile App, online store ya Custom Software banwayein—clear scope, maintainable code aur practical launch ke saath.",
        "Explore deliverables": "Project deliverables dekhein",
        "Web, software, and SaaS delivery": "Web, Software aur SaaS delivery",
        "A dependable foundation for your next digital product.": "Aapke agle digital product ke liye dependable foundation.",
        "Choose the right starting point, from a customer-ready website to a workflow platform built around your business.": "Customer-ready website se lekar aapke business ke mutabik workflow platform tak, apne project ke liye sahi starting point chunein.",
        "Web & e-commerce": "Web aur e-commerce",
        "Fast business websites and stores": "Fast Business Websites aur Online Stores",
        "Responsive layouts, clear content structure, technical SEO, and storefront experiences designed for real customer journeys.": "Responsive layouts, clear content structure, technical SEO aur real customer journeys ke liye design kiye gaye online stores.",
        "Custom software": "Custom software",
        "Applications for your workflows": "Aapke workflows ke liye applications",
        "Build internal tools, booking systems, customer portals, and dashboards that fit how your team operates.": "Aapki team ke kaam ke mutabik internal tools, booking systems, customer portals aur Dashboard banayein.",
        "Android & iOS apps": "Android & iOS Mobile Apps",
        "Mobile apps for your customers": "Aapke customers ke liye Mobile Apps",
        "Plan and build Android and iOS applications with focused user journeys, maintainable code, and a practical release path.": "Clear user journeys, maintainable code aur practical release plan ke saath Android & iOS Mobile Apps banayein.",
        "SaaS MVPs": "SaaS MVPs",
        "A focused first product release": "Product ka focused first release",
        "Scope and ship core user journeys with a maintainable application foundation that can evolve from customer feedback.": "Core user journeys ko scope karke aisa maintainable product launch karein jise customer feedback ke saath aage improve kiya ja sake.",
        "Mobile product engineering": "Mobile product development",
        "Build reliable mobile experiences for customers and teams, from a shared cross-platform codebase through store launch and ongoing improvements.": "Customers aur teams ke liye reliable mobile experiences banayein—shared cross-platform codebase, app store launch aur ongoing improvements ke saath.",
        "Cross-platform apps": "Cross-platform Mobile Apps",
        "React Native & Flutter": "React Native aur Flutter",
        "Develop Android and iOS applications with React Native or Flutter, choosing the approach that best fits product requirements, performance needs, and long-term maintenance.": "Product requirements, performance aur long-term maintenance ke mutabik React Native ya Flutter chunein aur Android & iOS Mobile Apps banayein.",
        "Web-first delivery": "Web-first approach",
        "Use PWAs when an installable, responsive web experience is the right fit, with offline support and resilient data sync for interrupted connections.": "Agar installable aur responsive Web experience aapke liye sahi ho, to offline support aur interrupted connections mein reliable data sync ke saath PWA banayein.",
        "Release & engagement": "Release aur customer engagement",
        "Notifications and app-store launch": "Push notifications aur app store launch",
        "Plan push notifications, testing, release assets, and launch support for Google Play Store and Apple App Store submissions.": "Google Play Store aur Apple App Store submission ke liye push notifications, testing, release assets aur launch support plan karein.",
        "Project deliverables": "Project ke deliverables",
        "Know what your build includes.": "Apne project mein shamil deliverables pehle se jaaniye.",
        "Scope is agreed before implementation. Typical deliverables are selected to fit the project and may include:": "Implementation se pehle scope agree karte hain. Project ke mutabik deliverables mein yeh shamil ho sakte hain:",
        "Experience design": "User experience design",
        "Custom UI/UX": "Custom UI/UX",
        "Responsive page and screen layouts": "Responsive page aur screen layouts",
        "Navigation and user-flow design": "Navigation aur user-flow design",
        "Accessible interaction patterns": "Accessible interaction patterns",
        "Product foundation": "Product ki strong foundation",
        "Application & data layer": "Application aur data layer",
        "Admin dashboard and role-based access": "Admin Dashboard aur role-based access",
        "Database schema and API setup": "Database schema aur API setup",
        "Integration and error-state handling": "Integrations aur error-state handling",
        "Launch readiness": "Launch ki taiyari",
        "SEO, deployment & support": "SEO, deployment aur support",
        "Technical SEO and performance checks": "Technical SEO aur performance checks",
        "Domain, hosting, and deployment setup": "Domain, hosting aur deployment setup",
        "30-day post-launch support for delivered scope": "Delivered scope ke liye launch ke baad 30 din ka support",
        "Technology choices": "Technology ka sahi chunav",
        "Modern tools, chosen for your requirements.": "Aapki requirements ke mutabik chune gaye modern tools.",
        "We select the stack around product needs and team handover—not trends alone.": "Hum tech stack sirf trends ke liye nahi, balki product needs aur aapki team ko smooth handover dhyan mein rakhkar chunte hain.",
        "Responsive interfaces": "Har screen ke liye responsive interfaces",
        "Angular, React, Next.js, HTML5, and Tailwind CSS for product experiences that work across screen sizes.": "Har screen par behtar experience ke liye Angular, React, Next.js, HTML5 aur Tailwind CSS.",
        "Backend & cloud": "Backend & Cloud",
        "Application services": "Application services aur APIs",
        "Node.js, PostgreSQL, AWS, and Cloudflare for APIs, data storage, deployment, and delivery.": "APIs, data storage, deployment aur delivery ke liye Node.js, PostgreSQL, AWS aur Cloudflare.",
        "Product quality": "Product ki quality",
        "Performance and maintainability": "Performance aur easy maintenance",
        "Structured code, technical SEO, automated checks where appropriate, and clear documentation for future development.": "Well-structured code, Technical SEO, zaroorat ke mutabik automated checks aur future development ke liye clear documentation.",
        "Cloud & performance engineering": "Cloud aur performance engineering",
        "Cloud Infrastructure, CI/CD & Performance Engineering": "Cloud Infrastructure, CI/CD aur Performance Engineering",
        "Ship changes reliably, keep services observable, and make customer experiences fast across regions and devices.": "Changes ko reliably release karein, services monitor karein aur har region aur device par customer experience fast rakhein.",
        "Cloud & edge delivery": "Cloud aur edge delivery",
        "AWS and Cloudflare": "AWS aur Cloudflare",
        "Deploy application infrastructure on AWS and use Cloudflare edge services for efficient delivery, caching, and resilient traffic handling.": "Application infrastructure AWS par deploy karein aur efficient delivery, caching aur reliable traffic handling ke liye Cloudflare edge services use karein.",
        "Automated releases": "Automated releases aur deployment",
        "CI/CD and uptime monitoring": "CI/CD aur uptime monitoring",
        "Set up automated build, test, and deployment pipelines alongside uptime checks and operational alerts for production services.": "Production services ke liye automated build, test aur deployment pipelines ke saath uptime checks aur operational alerts set up karein.",
        "Real-world speed": "Real-world performance",
        "Core Web Vitals optimization": "Core Web Vitals ki optimization",
        "Measure and improve loading, responsiveness, and visual stability to support better user experience and technical SEO.": "Behtar user experience aur Technical SEO ke liye loading speed, responsiveness aur visual stability measure karke improve karein.",
        "A clear path from idea to launch.": "Idea se launch tak ka clear plan.",
        "Scope": "Project scope",
        "Define users, outcomes, features, dependencies, and a delivery plan.": "Users, expected outcomes, features, dependencies aur delivery plan clear karein.",
        "Design": "Design aur planning",
        "Map user flows, interface structure, technical architecture, and data requirements.": "User flows, interface structure, technical architecture aur data requirements plan karein.",
        "Build": "Development",
        "Implement in reviewable stages with clear progress and quality checks.": "Har stage par clear progress updates aur quality checks ke saath development karein.",
        "Launch": "Live launch",
        "Deploy, verify the release, hand over the code, and support the agreed scope after launch.": "Deploy karke release verify karein, Source Code hand over karein aur agreed scope ke mutabik launch ke baad support dein.",
        "Web & software FAQ": "Web aur software ke baare mein FAQs",
        "Plan your build with confidence.": "Apne project ki planning confidence ke saath karein.",
        "How long does a website or SaaS MVP take?": "Website ya SaaS MVP banane mein kitna samay lagta hai?",
        "A focused business website typically takes 3–7 days. SaaS and app MVPs commonly take 1–3 weeks, depending on features, integrations, and review cycles.": "Focused business website aam taur par 3–7 din mein ready hoti hai. Features, integrations aur review cycles ke mutabik SaaS aur Mobile App MVPs mein 1–3 weeks lagte hain.",
        "Can you build on our existing stack?": "Kya aap hamare existing tech stack par kaam kar sakte hain?",
        "Yes. We can assess your current application and build on the existing stack when it is a practical fit for the required features, maintainability, and deployment environment.": "Haan. Hum aapki current application assess karke existing tech stack par kaam kar sakte hain, agar woh required features, maintenance aur deployment ke liye sahi ho.",
        "Who owns the code after launch?": "Launch ke baad Source Code ka ownership kiske paas hoga?",
        "Custom project code and deliverables are handed over under the agreed terms. We can also arrange project work under an NDA.": "Custom project ka Source Code aur deliverables agreed terms ke mutabik aapko hand over kiye jaate hain. Project NDA ke tahat bhi kiya ja sakta hai.",
        "Tell us what you want to build.": "Batayein, aap kya build karna chahte hain.",
        "Share your goals and we can help define a practical scope and next step.": "Apne goals share karein; hum practical scope aur agla step tay karne mein madad karenge.",

        "MCP, Web & Mobile App Engineering · Jaipur, India · Global Delivery": "MCP, Web aur Mobile App Engineering · Jaipur, India · Global Delivery",
        "Custom MCP Server Development & AI Agent Integration in India": "India mein Custom MCP Server Development aur AI Agent integration",
        "Connect AI assistants to the business data and tools your team relies on. BuildThink designs custom Model Context Protocol servers with clear access boundaries, tested integrations, and maintainable handover.": "AI Assistants ko aapke business data aur tools se connect karein. BuildThink clear access controls, tested integrations aur maintainable handover ke saath Custom Model Context Protocol Servers banata hai.",
        "Explore the architecture": "Architecture dekhein",
        "What MCP engineering enables": "MCP engineering se kya mumkin hai",
        "Put your existing systems to work with AI.": "Apne existing systems ko AI ke saath kaam mein laayein.",
        "A custom MCP integration gives assistants a defined way to request approved information and actions from the systems you already use.": "Custom MCP integration se AI Assistants aapke existing systems se approved information aur actions ek defined, secure tareeke se request kar sakte hain.",
        "Business knowledge": "Business information",
        "Answers grounded in live data": "Live data par aadharit jawab",
        "Let an assistant retrieve approved records from internal databases, documentation stores, and business APIs instead of relying only on static prompt context.": "AI Assistant ko sirf static prompts par depend na rakhein. Use internal Databases, documentation aur business APIs se approved records access karne dein.",
        "Team workflows": "Team ke workflows",
        "Useful actions with clear boundaries": "Clear access boundaries ke saath useful actions",
        "Expose specific tools for tasks such as preparing a report, creating a draft ticket, or checking an order, while keeping access limited to the intended workflow.": "Report taiyar karne, ticket ka draft banane ya order check karne jaise tasks ke liye specific tools dein. Access ko sirf zaroori workflow tak limited rakhein.",
        "Developer productivity": "Developer productivity",
        "AI connected to your toolchain": "AI ko aapke toolchain se connect karein",
        "Give compatible clients such as Cursor or Claude a consistent interface to selected repositories, APIs, and engineering resources.": "Cursor ya Claude jaise compatible clients ko selected repositories, APIs aur engineering resources ke liye ek consistent interface dein.",
        "Security architecture": "Secure system architecture",
        "A controlled bridge between AI and your systems.": "AI aur aapke systems ke beech secure, controlled connection.",
        "The MCP server exposes only the tools and data sources agreed for your use case. Authentication, authorization, validation, and deployment are designed around your environment.": "MCP Server sirf wahi tools aur data sources expose karta hai jo aapke use case ke liye agree hue hain. Authentication, authorization, validation aur deployment aapke environment ke mutabik design hote hain.",
        "Integration flow": "Integration flow",
        "From a user request to an approved system action": "User request se approved system action tak",
        "Cursor / Claude AI Client": "Cursor / Claude AI Client",
        "Authenticated MCP Server": "Authenticated MCP Server",
        "Approved Tools & Resources": "Approved tools aur resources",
        "Business APIs & Data": "Business APIs aur data",
        "Least privilege": "Minimum required access",
        "Scoped tools and access": "Scoped tools aur access",
        "Define allowed resources and actions deliberately, then map them to the access controls of the connected systems.": "Allowed resources aur actions soch-samajhkar define karein, phir unhe connected systems ke access controls se map karein.",
        "Credential handling": "Credential management",
        "Secrets kept out of source": "Secrets ko Source Code se alag rakhein",
        "Use environment-specific secret management and deployment practices suited to the hosting environment and connected services.": "Hosting environment aur connected services ke mutabik secret management aur deployment practices use karein.",
        "Validation & review": "Validation aur review",
        "Predictable integrations": "Reliable aur predictable integrations",
        "Validate inputs, handle failures explicitly, and test tool behavior against representative API and data scenarios.": "Inputs validate karein, failures ko clearly handle karein aur representative API aur data scenarios par tools test karein.",
        "How we deliver": "Hum kaise deliver karte hain",
        "From use case to dependable MCP integration.": "Use case se reliable MCP integration tak.",
        "A scoped engineering process keeps capabilities, data access, and handover clear.": "Clear engineering process se features, data access aur handover pehle se defined rehte hain.",
        "Discover": "Discovery",
        "Map the users, AI client, source systems, and business tasks the integration should support.": "Users, AI client, source systems aur un business tasks ko samjhein jinhe integration support karega.",
        "Design access": "Access design karein",
        "Define the MCP tools, resources, permissions, authentication, and deployment boundaries.": "MCP tools, resources, permissions, authentication aur deployment boundaries define karein.",
        "Build & validate": "Build aur validate karein",
        "Implement the server and connectors, then test successful, invalid, and failure scenarios.": "MCP Server aur connectors build karke successful, invalid aur failure scenarios test karein.",
        "Deploy & hand over": "Deploy aur hand over karein",
        "Deploy to the agreed environment and provide setup notes, source code, and a technical handover.": "Agreed environment par deploy karein aur setup notes, Source Code aur technical handover dein.",
        "MCP development FAQ": "MCP development FAQs",
        "Questions about custom MCP servers.": "Custom MCP Servers ke baare mein sawaal.",
        "What is a custom MCP server?": "Custom MCP Server kya hota hai?",
        "A custom MCP server implements Model Context Protocol tools or resources that let compatible AI clients request approved information or actions from selected business systems.": "Custom MCP Server, Model Context Protocol tools ya resources provide karta hai, jisse compatible AI clients selected business systems se approved information ya actions request kar sakte hain.",
        "Can an MCP server connect to our private APIs or database?": "Kya MCP Server hamare private APIs ya Database se connect ho sakta hai?",
        "Yes, subject to your environment and access policies. Integrations are scoped to the required endpoints or records, with credentials and deployment handled according to the agreed setup.": "Haan, aapke environment aur access policies ke mutabik. Integration sirf required endpoints ya records tak limited hota hai; credentials aur deployment agreed setup ke hisaab se handle hote hain.",
        "How do you approach MCP data security?": "MCP integration mein data security kaise maintain karte hain?",
        "We define access boundaries, validate requests, keep credentials out of source code, and follow the security controls available in your infrastructure. Specific controls depend on your systems and deployment requirements.": "Hum access boundaries define karte hain, requests validate karte hain, credentials ko Source Code se alag rakhte hain aur aapke infrastructure ke security controls follow karte hain. Exact controls aapke systems aur deployment requirements par depend karte hain.",
        "Can you integrate MCP with Cursor or Claude?": "Kya MCP ko Cursor ya Claude ke saath integrate kar sakte hain?",
        "We can build and configure MCP servers for compatible clients such as Cursor and Claude, based on the client capabilities and workflows in your project scope.": "Haan. Aapke project scope aur client capabilities ke mutabik Cursor ya Claude jaise compatible clients ke liye MCP Servers build aur configure kar sakte hain.",
        "Plan a secure AI integration.": "Secure AI integration plan karein.",
        "Share your systems and use case, and we can outline a practical MCP scope.": "Apne systems aur use case ke baare mein batayein; hum practical MCP scope suggest karenge.",

        "WhatsApp Automation, Web & Mobile Apps · Jaipur, India · Global Delivery": "WhatsApp Automation, Web aur Mobile Apps · Jaipur, India · Global Delivery",
        "WhatsApp Business Cloud API & AI Chatbot Automation Services": "WhatsApp Business Cloud API aur AI Chatbot Automation Services",
        "Connect customer conversations to the systems your team uses. BuildThink builds WhatsApp Cloud API integrations, webhook workflows, lead qualification, CRM updates, and AI-assisted support with clear human handoffs.": "Customer conversations ko aapki team ke systems se connect karein. BuildThink WhatsApp Cloud API integrations, Webhook workflows, lead qualification, CRM updates aur clear human handoffs ke saath AI-assisted support banata hai.",
        "See the lead workflow": "Lead workflow dekhein",
        "Webhook workflow": "Webhook workflow",
        "A lead journey your team can follow.": "Aisa lead journey jise aapki team aasani se manage kar sake.",
        "Connect the point of inquiry to a timely response, organized customer context, and a clear next action.": "Har inquiry ko timely response, organized customer context aur clear next step se connect karein.",
        "WhatsApp lead engine": "WhatsApp lead system",
        "From first click to tracked follow-up": "Pehle click se tracked follow-up tak",
        "Website / Ads": "Website / Ads",
        "Cloud Webhook": "Cloud Webhook",
        "Lead Qualification": "Lead qualification",
        "CRM & Team Alert": "CRM aur team alert",
        "Website or ads to cloud webhook to lead qualification to CRM and team alert": "Website ya Ads se Cloud Webhook, phir lead qualification, CRM aur team alert tak",
        "WhatsApp automation services": "WhatsApp automation services",
        "Move beyond a disconnected inbox.": "Alag-alag inboxes se aage badhein.",
        "Automate repetitive steps while giving people the context and control to handle conversations that need a personal response.": "Repetitive tasks automate karein aur team ko zaroori context aur control dein, taaki woh personal response wali conversations handle kar sake.",
        "Lead response": "Lead ka timely response",
        "Qualification and routing": "Lead qualification aur routing",
        "Collect useful details, classify inquiry types, and route conversations to the right team or next step.": "Zaroori details collect karein, inquiry type samjhein aur conversation ko sahi team ya next step tak route karein.",
        "AI-assisted support": "AI-assisted customer support",
        "Helpful responses with handoff": "Useful responses aur human handoff",
        "Use an AI assistant for defined FAQs and triage, with a clear path to a human when context, judgment, or account-specific support is needed.": "Defined FAQs aur initial triage ke liye AI Assistant use karein. Jab context, judgment ya account-specific support chahiye ho, conversation ko team member tak pahunchane ka clear option dein.",
        "Shared customer context": "Customer context ek jagah",
        "CRM and team notifications": "CRM aur team notifications",
        "Sync lead details and conversation status to your CRM or internal workflow, then notify the team responsible for follow-up.": "Lead details aur conversation status ko CRM ya internal workflow ke saath sync karein, phir follow-up wali team ko notify karein.",
        "Reliable integrations": "Reliable system integrations",
        "Designed for the systems around your conversations.": "Aapke customer conversations se jude systems ke liye design kiya gaya.",
        "The implementation can connect WhatsApp events to your website, cloud services, CRM, and team tools, based on the scope and access available.": "Agreed scope aur available access ke mutabik WhatsApp events ko website, Cloud services, CRM aur team tools se connect kiya ja sakta hai.",
        "Webhook handling": "Webhook events ka handling",
        "Validate and process events": "Events validate aur process karein",
        "Receive relevant events, verify requests according to platform guidance, handle retries, and keep processing behavior observable.": "Relevant events receive karein, platform guidance ke mutabik requests verify karein, retries handle karein aur processing ko monitor karein.",
        "CRM integration": "CRM integration",
        "Keep lead records organized": "Lead records organized rakhein",
        "Create or update records, capture conversation context, and track ownership so staff can continue follow-up without losing details.": "Records create ya update karein, conversation context capture karein aur ownership track karein, taaki team bina details miss kiye follow-up jaari rakh sake.",
        "Safe operations": "Secure operations",
        "Respect consent and access": "Consent aur access policies ka dhyan rakhein",
        "Protect integration credentials and design messaging workflows around the applicable customer-consent and platform policies.": "Integration credentials secure rakhein aur messaging workflows ko customer consent aur platform policies ke mutabik design karein.",
        "Implementation approach": "Implementation ka tareeka",
        "A structured path to production.": "Production tak pahunchne ka structured plan.",
        "Map conversations": "Conversation flow plan karein",
        "Identify entry points, inquiry types, customer consent needs, and human escalation paths.": "Entry points, inquiry types, customer consent requirements aur human escalation paths identify karein.",
        "Connect services": "Services connect karein",
        "Configure the Cloud API, webhook endpoint, CRM, and any required business integrations.": "Cloud API, Webhook endpoint, CRM aur zaroori business integrations configure karein.",
        "Test scenarios": "Scenarios test karein",
        "Validate incoming events, response paths, retries, routing rules, and handoff behavior.": "Incoming events, response paths, retries, routing rules aur handoff behavior validate karein.",
        "Launch & improve": "Launch karein aur improve karein",
        "Deploy with clear operational notes and refine the workflow using real team feedback.": "Clear operational notes ke saath deploy karein aur team ke real feedback se workflow improve karein.",
        "WhatsApp automation FAQ": "WhatsApp automation FAQs",
        "Questions about WhatsApp integrations.": "WhatsApp integrations ke baare mein sawaal.",
        "What can WhatsApp Cloud API automation do?": "WhatsApp Cloud API automation se kya kar sakte hain?",
        "It can connect eligible WhatsApp conversations to webhook workflows, lead capture, customer support steps, CRM updates, and team notifications, depending on platform access and scope.": "Platform access aur agreed scope ke mutabik, WhatsApp conversations ko Webhook workflows, lead capture, customer support steps, CRM updates aur team notifications se connect kiya ja sakta hai.",
        "Can WhatsApp messages be added to our CRM?": "Kya WhatsApp messages ko hamare CRM mein add kiya ja sakta hai?",
        "Yes. We can connect relevant customer and conversation events to a supported CRM or internal system, subject to its API, data model, and access controls.": "Haan. CRM ya internal system ke API, data model aur access controls ke mutabik customer aur conversation events connect kiye ja sakte hain.",
        "Can an AI chatbot hand a conversation to a person?": "Kya AI chatbot conversation ko team member tak transfer kar sakta hai?",
        "Yes. A workflow can recognize defined escalation conditions, preserve available context, and notify or route the conversation to a human support or sales team.": "Haan. Workflow escalation conditions pehchaan kar available context save kar sakta hai aur conversation ko support ya sales team tak route karke notify kar sakta hai.",
        "How do you handle consent and message policies?": "Customer consent aur messaging policies kaise handle karte hain?",
        "We design flows with customer consent, opt-in and opt-out handling, and current platform requirements in mind. Your business remains responsible for confirming its applicable policy and legal obligations.": "Hum customer consent, opt-in aur opt-out handling aur current platform requirements ko dhyan mein rakhkar workflows design karte hain. Apni applicable policies aur legal obligations confirm karna aapke business ki responsibility hai.",
        "Make every inquiry easier to manage.": "Har inquiry ko manage karna aasaan banayein.",
        "Tell us about your lead flow, CRM, and customer support needs.": "Apne lead flow, CRM aur customer support requirements ke baare mein batayein.",

        "Hi BuildThink! I would like to discuss this project scope.": "Hi BuildThink! Mujhe project ka scope discuss karna hai.",
        "Project type:": "Project type:",
        "Add-ons:": "Add-ons:",
        "Estimated delivery:": "Estimated delivery:",
        "None": "Koi nahi",
        "day": "din",
        "days": "din",
        "working days": "kaam ke din",
        "Hi BuildThink! I would like to discuss a project.": "Hi BuildThink! Mujhe ek project discuss karna hai.",
        "Name:": "Name:",
        "Service:": "Service:",
        "Project brief:": "Project brief:",
        "Hi BuildThink! I need a business website. Please help me plan the scope and delivery timeline.": "Hi BuildThink! Mujhe apne business ke liye website banwani hai. Scope aur delivery timeline plan karne mein help karein.",
        "Hi BuildThink! I would like to build a mobile app for Android and iOS. Please help me plan the scope and timeline.": "Hi BuildThink! Mujhe Android aur iOS ke liye Mobile App banwani hai. Scope aur timeline plan karne mein help karein.",
        "Hi BuildThink! I would like to discuss a custom MCP / AI server for my business.": "Hi BuildThink! Mujhe apne business ke liye Custom MCP / AI server chahiye. Scope aur timeline discuss karte hain.",
        "Please help me discuss the scope and timeline.": "Scope aur timeline discuss karne mein help karein.",
        "1–3 weeks": "1–3 weeks",
        "2–3 weeks": "2–3 weeks",
        "4–6 days": "4–6 days",
        "5–10 days": "5–10 days",
        "Hi BuildThink! I would like to build something similar to": "Hi BuildThink! Mujhe is tarah ka project banwana hai:",
        "Hi BuildThink!": "Hi BuildThink!",
        "New Project Inquiry": "New Project Inquiry",
        "Details:": "Project details:",
        "Client:": "Client:"
    }));

    const voiceSummaries = {
        "home-hero": {
            en: "BuildThink helps startups and businesses shape websites, Android and iOS apps, SaaS products, and MCP-powered AI integrations. We pair experienced engineering with clear scope and practical launches, so you move quickly without bloated software.",
            hinglish: "BuildThink startups aur businesses ke liye websites, Android-iOS apps, SaaS products aur MCP-based AI integrations banata hai. Pehle scope clear hota hai, phir experienced engineering se product bina extra complexity ke launch hota hai."
        },
        "home-philosophy": {
            en: "We begin with clean architecture and use AI to speed up delivery without cutting corners. You get strong performance, full ownership of your custom code, and direct support from the engineers building your product.",
            hinglish: "Har product ki shuruaat solid architecture se hoti hai; AI tools delivery ko tez karte hain, quality ko kam nahi. Aapko fast performance, custom code ka poora ownership aur product banane wali team se seedha support milta hai."
        },
        "home-services": {
            en: "Our seven services cover websites and online stores, custom software and apps, MCP servers, WhatsApp and AI automation, startup MVPs, cloud performance, and AEO/GEO visibility. Depending on scope, projects range from focused website launches to one-to-three-week MVPs and AI integrations. You get clear milestones, post-launch support, and ownership of your custom code.",
            hinglish: "Hum saat tarah ke digital projects banate hain: websites aur online stores, custom software aur apps, MCP servers, WhatsApp-AI automation, startup MVPs, cloud-performance aur AI search visibility. Scope ke hisaab se project kuch din se lekar ek-se-teen hafton tak chal sakta hai. Milestones clear rehte hain, launch ke baad support milta hai aur custom code aapka hota hai."
        },
        "home-solutions": {
            en: "We build practical systems such as AI assistants connected to business data, shared WhatsApp lead and CRM inboxes, and fast websites or online stores. Each solution connects the customer journey to the tools and workflows your team already uses.",
            hinglish: "Hum business data se jude AI assistants, WhatsApp leads ke liye shared CRM inbox aur fast online stores jaise useful systems banate hain. Har solution customer ke journey ko aapki team ke existing tools aur roz ke workflows se jodta hai."
        },
        "home-why-us": {
            en: "Expect fixed pricing, faster AI-assisted delivery, full ownership of your source code and intellectual property, and no vendor lock-in. You work directly with the engineering team and keep control of the tools and accounts behind your product.",
            hinglish: "Aapko fixed pricing, AI-assisted tez delivery, source code aur intellectual property ka poora ownership milta hai, bina vendor lock-in ke. Aap engineering team ke saath seedha kaam karte hain aur product ke tools aur accounts par control rakhte hain."
        },
        "home-industries": {
            en: "We build for SaaS founders validating an idea, local businesses and clinics improving discovery and appointments, and ecommerce brands selling across devices. Agencies and real-estate teams can also use clearer service pages, lead capture, and organized follow-up.",
            hinglish: "Hum SaaS founders ko ideas validate karne, local businesses aur clinics ko customers aur appointments tak pahunchne, aur ecommerce brands ko online selling mein help karte hain. Agencies aur real-estate teams ke liye bhi clear service pages, lead capture aur organized follow-up banate hain."
        },
        "home-tech-stack": {
            en: "The frontend toolkit includes Angular, React, React Native, Flutter, PWAs, Next.js, and Tailwind; backend and delivery use Node.js, PostgreSQL, AWS, and Cloudflare. MCP, Cursor workflows, and WhatsApp Cloud API connect products and automation, with maintainability and performance guiding each choice.",
            hinglish: "Frontend ke liye Angular, React, React Native, Flutter, PWA, Next.js aur Tailwind; backend ke liye Node.js aur PostgreSQL use karte hain. AWS, Cloudflare, MCP, Cursor workflows aur WhatsApp Cloud API ko project ke hisaab se jodte hain, taaki product fast aur maintainable rahe."
        },
        "home-models": {
            en: "Choose a launchpad website in about three to seven days, a SaaS or app MVP in one to three weeks, or custom MCP and AI engineering with a tailored scope. Each model includes defined deliverables, from SEO and launch setup to integrations, testing, and handover.",
            hinglish: "Aap teen se saat din ka Launchpad website, ek-se-teen hafton ka SaaS ya app MVP, ya custom scope wala MCP aur AI engineering project choose kar sakte hain. Har option mein deliverables pehle clear hote hain, jaise SEO, launch setup, integrations, testing aur handover."
        },
        "home-process": {
            en: "We start by understanding your goals and turning them into a clear scope, timeline, and fixed quote. Then we plan the design and architecture, build in reviewable stages with staging links, and launch with domain, SSL, search-console setup, and agreed support.",
            hinglish: "Pehle aapke goals samajhkar clear scope, timeline aur fixed quote tay karte hain. Phir design aur architecture plan karke staging links ke saath step-by-step build karte hain, aur aakhir mein domain, SSL, Search Console setup aur agreed support ke saath launch karte hain."
        },
        "home-insights": {
            en: "Explore practical guidance on secure MCP connections to live business data, faster SaaS MVPs with engineering-led AI assistance, and WhatsApp lead workflows. The guides focus on permissions, code review, validated webhooks, customer consent, and useful CRM follow-up.",
            hinglish: "Yahan live business data se secure MCP connection, AI-assisted SaaS MVP delivery aur WhatsApp lead workflows par practical guides milengi. Inmein access control, code review, verified webhooks, customer consent aur CRM follow-up ko simple tareeke se samjhaya gaya hai."
        },
        "home-estimator": {
            en: "Choose a website, mobile app, SaaS app, MCP integration, or AEO/GEO project, then add options like WhatsApp automation, a dashboard, or advanced SEO. The estimator combines the base timeline with add-on days, shows the selected scope, and prepares a WhatsApp brief you can send to the team.",
            hinglish: "Website, mobile app, SaaS, MCP integration ya AEO/GEO project chunein, phir WhatsApp automation, dashboard ya advanced SEO jaise add-ons select karein. Estimator base time mein extra din jodkar updated timeline dikhata hai aur selected scope ka WhatsApp brief ready karta hai."
        },
        "home-faq": {
            en: "Get clear answers about fixed-price proposals, delivery timelines, revisions, hosting and third-party costs, and how MCP data access is protected. We also explain global collaboration, source-code ownership, NDAs, and the 30-day support window.",
            hinglish: "Yahan pricing aur fixed quote, delivery time, revisions, hosting ya third-party costs, aur MCP data security ke jawab milte hain. Global clients ke saath kaam, source-code ownership, NDA aur 30-day post-launch support bhi explain kiya gaya hai."
        },
        "home-inquiry": {
            en: "Share your name, choose a service, and describe the project in the inquiry form. Your details are organized into a WhatsApp message so you can review it and send it directly to the team.",
            hinglish: "Form mein apna naam, service aur project ki details share karein. Aapki information WhatsApp message mein arrange hogi, jise review karke seedha team ko bhej sakte hain."
        },
        "web-hero": {
            en: "BuildThink delivers business websites, online stores, Android and iOS apps, and custom SaaS software from Jaipur for clients worldwide. Each build starts with clear scope and is planned for maintainable code, reliable performance, and a practical launch.",
            hinglish: "BuildThink Jaipur se worldwide clients ke liye business websites, online stores, Android-iOS apps aur custom SaaS software banata hai. Har project ka scope pehle clear hota hai, aur focus maintainable code, reliable speed aur practical launch par rehta hai."
        },
        "web-capabilities": {
            en: "The service covers customer-ready websites and stores, internal tools and booking systems, Android and iOS apps, and focused SaaS MVPs. Choose the starting point that fits your workflow, then grow it with a maintainable foundation shaped by real customer feedback.",
            hinglish: "Is service mein customer-ready websites aur stores, internal tools aur booking systems, Android-iOS apps, aur focused SaaS MVPs shamil hain. Apne workflow ke mutabik shuruaat choose karein, phir customer feedback ke saath product ko aage badhayein."
        },
        "web-mobile-apps": {
            en: "Build cross-platform apps with React Native or Flutter, or choose a progressive web app when installable web access and offline support fit better. The team can also plan push notifications, testing, store assets, and launch support for Google Play and Apple App Store.",
            hinglish: "React Native ya Flutter se Android-iOS apps banayein, ya jab web experience sahi ho tab offline support ke saath PWA choose karein. Push notifications, testing, store ke release assets aur Google Play ya Apple App Store launch ki planning bhi ho sakti hai."
        },
        "web-deliverables": {
            en: "A typical build includes responsive UI and user flows, accessible interactions, dashboards and access roles, database and API work, and integration handling. Scope can also include technical SEO, domain and hosting setup, deployment, and 30-day support for the delivered work.",
            hinglish: "Project mein responsive UI, user flows, accessible interactions, dashboards, access roles, database aur API setup shamil ho sakte hain. Zaroorat ke mutabik technical SEO, domain-hosting, deployment aur delivered scope ke liye 30-day support bhi milta hai."
        },
        "web-tech-stack": {
            en: "Frontend choices include Angular, React, Next.js, HTML5, and Tailwind; backend and cloud services include Node.js, PostgreSQL, AWS, and Cloudflare. We add structured code, technical SEO, suitable automated checks, and clear documentation so your team can maintain the product.",
            hinglish: "Frontend mein Angular, React, Next.js, HTML5 aur Tailwind; backend aur cloud ke liye Node.js, PostgreSQL, AWS aur Cloudflare use ho sakte hain. Saath mein structured code, technical SEO, useful automated checks aur clear documentation dete hain, taaki aapki team product maintain kar sake."
        },
        "web-cloud-performance": {
            en: "Deploy on AWS and use Cloudflare for caching and resilient delivery, with automated build, test, and release pipelines. Uptime monitoring, alerts, and Core Web Vitals improvements help keep production services observable and customer experiences fast.",
            hinglish: "AWS par deploy karke Cloudflare se caching aur reliable delivery set karte hain, saath hi automated build, test aur release pipelines banate hain. Uptime monitoring, alerts aur Core Web Vitals improvements se production service par nazar rehti hai aur website fast chalti hai."
        },
        "web-process": {
            en: "First define users, outcomes, features, dependencies, and timeline; then map the interface, architecture, and data needs. Build in reviewable stages with progress and quality checks, then deploy, verify, hand over the code, and support the agreed scope.",
            hinglish: "Pehle users, goals, features, dependencies aur timeline clear karte hain; phir interface, architecture aur data ki planning hoti hai. Build ke dauran progress aur quality checks milte hain, aur launch par deployment verify karke code handover aur agreed support dete hain."
        },
        "web-faq": {
            en: "A focused website usually takes three to seven days, while SaaS and app MVPs commonly take one to three weeks. We can build on a suitable existing stack, and the agreed handover covers custom code ownership with NDA options when needed.",
            hinglish: "Focused website aam taur par teen se saat din leti hai, aur SaaS ya app MVP ko aksar ek-se-teen hafte lagte hain. Practical ho to existing tech stack par kaam karte hain; handover mein custom code aapko milta hai aur zaroorat par NDA bhi ho sakta hai."
        },
        "web-cta": {
            en: "Tell us what you want to build and share the goals behind it. The team can help turn that into a practical scope and a clear next step.",
            hinglish: "Aap kya build karna chahte hain aur uska goal kya hai, humein batayein. Team us idea ko practical scope aur clear next step mein badalne mein help karegi."
        },
        "mcp-hero": {
            en: "Custom Model Context Protocol servers connect AI assistants to the business data and tools your team already relies on. BuildThink designs scoped access, tested integrations, and maintainable handover for AI workflows that need real system context.",
            hinglish: "Custom MCP servers AI assistants ko aapke business data aur roz ke tools se jodte hain. Hum access ko zaroorat tak limit karte hain, integrations test karte hain aur aisa handover dete hain jise aapki team aage maintain kar sake."
        },
        "mcp-use-cases": {
            en: "MCP can retrieve approved records from databases, documents, and business APIs; expose bounded actions such as drafting a ticket or checking an order; and connect clients like Cursor or Claude to selected engineering resources. Each capability is limited to the information and workflow it needs.",
            hinglish: "MCP se AI approved database, documents aur business APIs se information la sakta hai, ticket draft ya order check jaise limited actions kar sakta hai, aur Cursor ya Claude ko selected engineering resources se jod sakta hai. Har capability ko sirf zaroori data aur workflow tak rakha jata hai."
        },
        "mcp-architecture": {
            en: "The flow runs from an AI client through an authenticated MCP server to approved tools, APIs, and data. We define least-privilege access, keep secrets out of source code, validate inputs, handle failures clearly, and test representative scenarios.",
            hinglish: "AI client authenticated MCP server ke zariye sirf approved tools, APIs aur data tak pahunchta hai. Access limited rakhte hain, secrets source code se bahar, inputs validate, failures clearly handle aur real scenarios par integrations test karte hain."
        },
        "mcp-delivery": {
            en: "Delivery begins by mapping users, clients, systems, and business tasks, then defining tools, resources, permissions, and deployment boundaries. We build connectors, test success and failure cases, deploy to the agreed environment, and hand over source code and setup notes.",
            hinglish: "Pehle users, AI client, systems aur business tasks samajhte hain; phir tools, resources, permissions aur deployment boundaries decide hoti hain. Connectors build aur test karke agreed environment mein deploy karte hain, saath mein source code aur setup notes hand over hote hain."
        },
        "mcp-faq": {
            en: "A custom MCP server gives compatible AI clients controlled access to selected tools and resources. Private APIs and databases can be connected when access allows, with scoped permissions, protected credentials, validated requests, and client-specific setup for tools such as Cursor or Claude.",
            hinglish: "Custom MCP server compatible AI clients ko selected tools aur resources ka controlled access deta hai. Access policies ke mutabik private API ya database connect kar sakte hain; permissions limited, credentials secure aur requests validated rehti hain, aur Cursor ya Claude jaise clients ke hisaab se setup hota hai."
        },
        "mcp-cta": {
            en: "Share the systems your team uses and the AI workflow you want to improve. We can outline a secure MCP scope, the required access, and a practical delivery plan.",
            hinglish: "Aapki team kaun se systems use karti hai aur AI se kaunsa workflow improve karna hai, yeh batayein. Hum secure MCP scope, required access aur practical delivery plan suggest karenge."
        },
        "whatsapp-hero": {
            en: "Connect WhatsApp Cloud API conversations to webhooks, lead qualification, CRM updates, and AI-assisted support. The workflow gives new inquiries a timely response while handing context-sensitive conversations to a person.",
            hinglish: "WhatsApp Cloud API ko webhooks, lead qualification, CRM updates aur AI-assisted support se jodiye. New inquiries ko jaldi response milta hai, aur jahan personal context chahiye wahan conversation team member ko transfer hoti hai."
        },
        "whatsapp-workflow": {
            en: "A visitor arrives from your website or an ad, a Cloud API webhook receives the inquiry, and qualification routes it to the right team. CRM records and team alerts keep the conversation visible through follow-up.",
            hinglish: "Customer website ya ad se aata hai, Cloud API webhook inquiry receive karta hai aur qualification use sahi team tak pahunchati hai. CRM record aur team alert se follow-up sabko visible rehta hai."
        },
        "whatsapp-capabilities": {
            en: "Automate first responses, collect useful details, classify inquiries, and route leads to the right next step. AI can handle defined FAQs and triage, while human handoff and CRM notifications preserve context for support that needs judgment.",
            hinglish: "Pehla response automate karein, zaroori details lein, inquiry samjhein aur lead ko sahi next step tak bhejein. AI defined FAQs sambhal sakta hai, aur jab insani samajh zaroori ho to context ke saath team ko handoff aur CRM notification milta hai."
        },
        "whatsapp-integrations": {
            en: "The integration can validate webhook events, process retries, and keep activity observable; sync customer details and ownership into a CRM; and protect credentials while respecting consent and platform messaging rules. The exact connections follow your systems and approved access.",
            hinglish: "Integration webhook events verify karti hai, retries handle karti hai aur activity ko trackable rakhti hai; customer details aur ownership CRM mein sync karti hai; aur credentials secure rakhte hue consent aur platform rules follow karti hai. Connections aapke systems aur approved access ke mutabik set hote hain."
        },
        "whatsapp-delivery": {
            en: "We map entry points, inquiry types, consent needs, and escalation paths, then connect the Cloud API, webhook, CRM, and business systems. After testing replies, retries, routing, and handoffs, we launch with operating notes and refine the workflow from team feedback.",
            hinglish: "Pehle entry points, inquiry types, consent aur escalation paths map karte hain; phir Cloud API, webhook, CRM aur business systems connect hote hain. Replies, retries, routing aur handoff test karke launch karte hain, phir team ke feedback se workflow improve hota hai."
        },
        "whatsapp-faq": {
            en: "WhatsApp automation can support lead capture, customer support, CRM updates, and team notifications when platform access permits. CRM connections depend on its API, AI flows can hand off to a person with context, and messaging must respect opt-in, opt-out, and applicable policies.",
            hinglish: "Platform access ke hisaab se WhatsApp automation leads capture, customer support, CRM updates aur team alerts sambhal sakti hai. CRM ka connection uske API par depend karta hai, AI zaroorat par context ke saath insaan ko handoff karta hai, aur messages mein opt-in, opt-out aur policies ka dhyan rehta hai."
        },
        "whatsapp-cta": {
            en: "Tell us where your leads come from, which CRM you use, and what customer support should handle. We can map a WhatsApp workflow with clear routing, follow-up, and human handoff.",
            hinglish: "Leads kahan se aate hain, kaunsa CRM use hota hai aur support ko kya sambhalna hai, yeh batayein. Hum WhatsApp workflow mein routing, follow-up aur human handoff clear karke plan karenge."
        },
        "aeo-hero": {
            en: "AEO makes useful answers easier for answer engines to retrieve, while GEO strengthens how your brand, expertise, and services appear in generative search. We improve content, entity signals, and technical structure for ChatGPT, Perplexity, and Google AI Overviews without promising specific citations or rankings.",
            hinglish: "AEO aapke useful jawab ko answer engines ke liye dhoondhna aasaan banata hai, aur GEO generative search mein brand aur expertise ko behtar present karta hai. Hum content, entity signals aur technical structure sudhaarte hain, lekin kisi specific AI mention ya ranking ki guarantee nahi dete."
        },
        "aeo-overview": {
            en: "Answer Engine Optimization organizes concise answers, definitions, timelines, and comparisons so systems can retrieve and cite them. Generative Engine Optimization connects your brand, services, location, authorship, and evidence through consistent content, internal links, and structured data.",
            hinglish: "AEO mein concise jawab, definitions, timelines aur comparisons ko aise organize karte hain ki answer engines unhe dhoondh aur cite kar sakein. GEO mein consistent content, internal links aur structured data se aapka brand, services, location, authorship aur proof ek doosre se connect hote hain."
        },
        "aeo-deliverables": {
            en: "We reshape service pages around buyer questions with direct answers and supporting detail, add organization, service, and FAQ JSON-LD, and strengthen topical coverage and internal links. The result is a practical foundation for clearer AI retrieval and citations, not a ranking guarantee.",
            hinglish: "Buyer ke sawaalon ke around service pages par direct answers aur useful details likhte hain, organization-service-FAQ JSON-LD add karte hain, aur topic coverage aur internal links strong karte hain. Isse AI ko aapka business samajhne aur cite karne ke liye clear information milti hai; ranking guarantee nahi hoti."
        },
        "aeo-process": {
            en: "The one-to-three-week engagement audits existing pages, schemas, entity consistency, answer coverage, and crawlability. We map buyer intent, optimize content and internal links, implement structured data, then validate rendering and hand over the completed work.",
            hinglish: "Ek-se-teen hafton ke project mein existing pages, schema, entity consistency, answers aur crawlability check karte hain. Buyer intent map karke content, internal links aur structured data improve karte hain, phir rendering validate karke final work hand over hota hai."
        },
        "aeo-faq": {
            en: "AEO improves how easily answer engines retrieve and cite content, while GEO improves brand representation in generative results. Visibility can improve but no specific citation is guaranteed; the typical engagement takes one to three weeks and can be delivered from Jaipur to clients worldwide.",
            hinglish: "AEO content ko answer engines ke liye dhoondhna aur cite karna aasaan banata hai, jabki GEO generative results mein brand ko behtar present karta hai. Visibility improve ho sakti hai, par specific AI mention pakka nahi hota; aam taur par kaam ek-se-teen hafton mein Jaipur se worldwide clients ke liye deliver hota hai."
        },
        "aeo-cta": {
            en: "Share your website and the questions your customers ask. We can identify the pages and proof points to improve for clearer AI search visibility.",
            hinglish: "Apni website aur customers ke common sawaal share karein. Hum batayenge ki AI search mein clear visibility ke liye kaun se pages aur proof points improve karne chahiye."
        }
    };

    const normalize = (value) => value.replace(/\s+/g, " ").trim();
    const textState = new WeakMap();
    const attributeState = new WeakMap();
    const observedAttributes = ["aria-label", "alt", "placeholder", "title"];
    let language = "en";
    let activeVoice = null;
    let lastVoiceKey = null;
    const voiceControls = [];

    function setVoiceButtonLabel(button, speaking) {
        const label = speaking ? "⏹ Stop" : language === "hinglish" ? "🔊 Suno" : "🔊 Listen";
        button.textContent = label;
        button.setAttribute("aria-label", label);
        button.setAttribute("aria-pressed", String(speaking));
    }

    function updateVoiceLabels() {
        voiceControls.forEach(({ button, askButton }) => {
            setVoiceButtonLabel(button, false);
            askButton.textContent = language === "hinglish" ? "AI se poochhein" : "Ask AI";
        });
        if (lastVoiceKey && voiceSummaries[lastVoiceKey]) {
            window.YSLastVoiceSummary = voiceSummaries[lastVoiceKey][language];
        }
    }

    function cancelVoice() {
        if (activeVoice) {
            setVoiceButtonLabel(activeVoice.button, false);
            activeVoice = null;
        }
        if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    }

    function fallbackToHomepageAssistant(summary) {
        const homepage = new URL("index.html", window.location.href);
        homepage.searchParams.set("voiceSummary", summary);
        window.location.assign(homepage.href);
    }

    function openVoiceAssistant(summary) {
        window.YSLastVoiceSummary = summary;
        if (typeof window.toggleYsChat === "function" && typeof window.addYsMsg === "function") {
            const panel = document.getElementById("ys-chat-panel");
            if (panel) {
                if (!panel.classList.contains("open")) {
                    window.toggleYsChat(summary);
                } else {
                    window.addYsMsg(summary);
                }
                return;
            }
        }

        if (typeof window.YSOpenVoiceAssistant === "function") {
            window.YSOpenVoiceAssistant(summary);
            return;
        }

        fallbackToHomepageAssistant(summary);
    }

    function createVoiceSummaryControls(section) {
        const voiceKey = section.dataset.voiceKey;
        const heading = section.querySelector("h1, h2");
        const summary = voiceSummaries[voiceKey];
        if (!voiceKey || !summary || !heading) {
            console.error("Section voice summary is missing a key, script, or heading.", {
                voiceKey,
                section
            });
            return;
        }

        const actions = document.createElement("div");
        const button = document.createElement("button");
        const askButton = document.createElement("button");

        actions.className = "voice-summary-actions";
        actions.dataset.ysNoTranslate = "";
        button.type = "button";
        button.className = "voice-summary-button";
        button.dataset.voiceKey = voiceKey;
        button.setAttribute("aria-pressed", "false");
        setVoiceButtonLabel(button, false);

        askButton.type = "button";
        askButton.className = "voice-summary-ask";
        askButton.dataset.voiceKey = voiceKey;
        askButton.textContent = language === "hinglish" ? "AI se poochhein" : "Ask AI";
        askButton.setAttribute("aria-label", askButton.textContent);

        actions.append(button, askButton);
        heading.insertAdjacentElement("afterend", actions);
        voiceControls.push({ button, askButton });

        const getSummary = () => language === "hinglish" ? summary.hinglish : summary.en;
        askButton.addEventListener("click", () => {
            cancelVoice();
            lastVoiceKey = voiceKey;
            openVoiceAssistant(getSummary());
        });
        button.addEventListener("click", () => {
            const spokenSummary = getSummary();
            lastVoiceKey = voiceKey;
            window.YSLastVoiceSummary = spokenSummary;
            if (!("speechSynthesis" in window) || typeof window.SpeechSynthesisUtterance !== "function") {
                openVoiceAssistant(spokenSummary);
                return;
            }

            if (activeVoice && activeVoice.button === button) {
                cancelVoice();
                return;
            }

            cancelVoice();
            const utterance = new SpeechSynthesisUtterance(spokenSummary);
            const locale = language === "hinglish" ? "hi-IN" : "en-IN";
            utterance.lang = locale;
            utterance.rate = 0.96;
            utterance.pitch = 1.02;
            const voices = window.speechSynthesis.getVoices();
            const voice = voices.find((candidate) => candidate.lang.toLowerCase() === locale.toLowerCase()) ||
                voices.find((candidate) => candidate.lang.toLowerCase().startsWith(locale.slice(0, 2).toLowerCase()));
            if (voice) utterance.voice = voice;

            activeVoice = { button, utterance };
            utterance.onstart = () => {
                if (activeVoice && activeVoice.utterance === utterance) setVoiceButtonLabel(button, true);
            };
            utterance.onend = () => {
                if (activeVoice && activeVoice.utterance === utterance) cancelVoice();
            };
            utterance.onerror = (event) => {
                if (activeVoice && activeVoice.utterance === utterance) {
                    console.error("Section voice summary could not be played.", event.error);
                    cancelVoice();
                }
            };
            window.speechSynthesis.speak(utterance);
        });
    }

    try {
        const savedLanguage = localStorage.getItem("ys_lang");
        language = savedLanguage === "hinglish" || savedLanguage === "hi" ? "hinglish" : "en";
    } catch (error) {
        console.error("Could not read the saved language preference.", error);
    }

    const isExcluded = (element) =>
        !element ||
        Boolean(element.closest("script, style, pre, code, [data-ys-no-translate], .u-msg:not([data-ys-translate-user])"));

    function translateTextNode(node) {
        if (isExcluded(node.parentElement)) return;
        const current = node.nodeValue;
        let state = textState.get(node);
        if (!state) {
            state = { source: current, rendered: current };
            textState.set(node, state);
        } else if (current !== state.rendered) {
            state.source = current;
        }

        const key = normalize(state.source);
        const translated = language === "hinglish" ? hinglish.get(key) : null;
        const leading = state.source.match(/^\s*/)[0];
        const trailing = state.source.match(/\s*$/)[0];
        const next = translated ? `${leading}${translated}${trailing}` : state.source;
        if (next !== current) node.nodeValue = next;
        state.rendered = next;
    }

    function translateAttributes(element) {
        if (isExcluded(element)) return;
        let states = attributeState.get(element);
        if (!states) {
            states = new Map();
            attributeState.set(element, states);
        }

        observedAttributes.forEach((name) => {
            if (!element.hasAttribute(name)) return;
            const current = element.getAttribute(name);
            let state = states.get(name);
            if (!state) {
                state = { source: current, rendered: current };
                states.set(name, state);
            } else if (current !== state.rendered) {
                state.source = current;
            }
            const translated = language === "hinglish" ? hinglish.get(normalize(state.source)) : null;
            const next = translated || state.source;
            if (next !== current) element.setAttribute(name, next);
            state.rendered = next;
        });
    }

    function walk(root) {
        if (root.nodeType === Node.TEXT_NODE) {
            translateTextNode(root);
            return;
        }
        if (root.nodeType === Node.ELEMENT_NODE) {
            if (isExcluded(root)) return;
            translateAttributes(root);
        }
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) translateTextNode(node);
        if (root.nodeType === Node.ELEMENT_NODE) {
            root.querySelectorAll("*").forEach(translateAttributes);
        }
    }

    function updateLanguageControls() {
        document.querySelectorAll("[data-ys-lang-switcher] [data-ys-lang-toggle]").forEach((button) => {
            const targetLanguage = language === "en" ? "hinglish" : "en";
            button.textContent = targetLanguage === "hinglish" ? "Hinglish" : "English";
            button.setAttribute(
                "aria-label",
                targetLanguage === "hinglish" ? "Switch to Hinglish" : "Switch to English"
            );
        });
    }

    function setLanguage(nextLanguage) {
        if (nextLanguage !== "en" && nextLanguage !== "hinglish") return;
        if (nextLanguage !== language) cancelVoice();
        language = nextLanguage;
        document.documentElement.lang = language === "hinglish" ? "hi-Latn" : "en";
        try {
            localStorage.setItem("ys_lang", language);
        } catch (error) {
            console.error("Could not save the language preference.", error);
        }
        walk(document.body);
        updateLanguageControls();
        window.dispatchEvent(new CustomEvent("ys-language-change", {
            detail: { language }
        }));
    }

    document.addEventListener("click", (event) => {
        const button = event.target.closest("[data-ys-lang-toggle]");
        if (button) setLanguage(language === "en" ? "hinglish" : "en");
    });

    document.querySelectorAll("main section").forEach(createVoiceSummaryControls);
    window.addEventListener("ys-language-change", updateVoiceLabels);
    window.addEventListener("pagehide", cancelVoice);

    const observer = new MutationObserver((records) => {
        records.forEach((record) => {
            if (record.type === "characterData") {
                translateTextNode(record.target);
                return;
            }
            if (record.type === "attributes") {
                translateAttributes(record.target);
                return;
            }
            record.addedNodes.forEach(walk);
        });
    });

    observer.observe(document.body, {
        attributes: true,
        attributeFilter: observedAttributes,
        characterData: true,
        childList: true,
        subtree: true
    });

    window.YSI18n = {
        get language() {
            return language;
        },
        translate(value) {
            const key = normalize(String(value));
            return language === "hinglish" ? hinglish.get(key) || value : value;
        }
    };

    document.documentElement.lang = language === "hinglish" ? "hi-Latn" : "en";
    walk(document.body);
    updateLanguageControls();
})();
