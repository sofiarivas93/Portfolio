// Versión en inglés de los proyectos, por slug. Solo lleva textos: se combina encima de la versión en
// español de projects.js (ver localize), así que imágenes, posiciones y colores salen de allá.
// - Los objetos se combinan campo por campo y las listas posición por posición.
// - {} o null en una lista deja ese elemento como está en español (por ejemplo, una cita que ya está en inglés).
// - Si falta un proyecto o un texto, se muestra en español.

export default {
  'staffing-cockpit': {
    description: 'Staffing decisions with clear data, in a single dashboard.',
    headline: 'Staffing decisions with clear data, in a single dashboard.',
    summary: 'An experience that connects people and technology.',
    imageAlt: 'Collage of the four Power BI dashboard views, with the costs and positions view in front',
    caseStudy: {
      summary: {
        intro:
          'The staffing and operations teams spent days pulling their indicators together and had to check several sources that were often out of date. I designed a Power BI dashboard that brings together availability, bench, placement KPIs and demand. Each view was validated with users before it was built.',
        facts: [{ label: 'Role' }, { label: 'Period' }, { label: 'Tools' }],
        highlights: [{ label: 'Dashboards' }, { label: 'Rounds of usability testing' }, { label: 'Participants' }],
        collage: {
          caption: 'Figma designs · Availability, bench and costs/positions.',
          images: [
            { alt: 'Mockup of the availability view in FTE, with filters on the left and summary and detail tables' },
            { alt: 'Mockup of the bench heat map by region and level, week by week' },
            { alt: 'Mockup of the positions view with four monthly charts and the 80% goal marked' },
            { alt: 'Mockup of the opportunity cost and revenue view, with two KPI cards' },
          ],
        },
      },
      titles: { solution: 'The four views', results: 'Validation' },
      context: {
        intro:
          'To make hiring decisions, or to know whether they had capacity for a new project or client, the staffing and operations teams relied on Excel spreadsheets, meetings with managers and org charts.',
        shift: {
          before: {
            label: 'Before · scattered information',
            items: ['Excel spreadsheets', 'Managers’ knowledge', 'Org charts'],
          },
          arrow: 'Solution',
          after: {
            label: 'After · Staffing Cockpit',
            lines: ['Availability · Bench', 'Costs and positions · Demand'],
            text: 'The information each role needs to decide in time.',
          },
        },
      },
      problem: {
        intro:
          'KPIs were measured late, data arrived incomplete or out of date, and every time the board asked for information, it had to be put together again.',
        questions: ['How might we turn scattered data into clear, up-to-date information to make decisions in time?'],
      },
      role: 'I was the UX/UI designer. I was responsible for stakeholder research, the visual system, the prototypes and the usability testing.',
      process: {
        items: [
          {
            title: 'Understand the business.',
            text: 'Meetings with each stakeholder about their day-to-day work, the tools they used, the information the board asks them for and how often they need to update it.',
          },
          {
            title: 'Understand the data.',
            text: 'I worked with the Data Science team to learn what data existed, what business value it provided and how to represent it.',
          },
          {
            title: 'Define the visual system.',
            text: 'Palette, typography and the right chart type for each piece of data. For example, cards for an at-a-glance KPI, bars to compare months, lines for trends and a heat map for availability peaks.',
          },
          {
            title: 'Validate in cycles.',
            text: 'For each view: user testing of the Figma prototype, prioritization with the product team by impact and effort, Jira tickets, the build in Power BI and a demo with real data.',
          },
        ],
        cycle: {
          steps: ['Figma prototype', 'User testing', 'Prioritize + Jira', 'Power BI + demo'],
          label: 'Validate before building',
          title: 'Each round fed the next decision.',
          text: [
            'Frequency, impact and persistence to understand the problem.',
            'Impact and effort to agree on what adds the most value to the product.',
          ],
        },
      },
      findings: {
        intro: 'Two archetypes based on real stakeholders, whose names are kept confidential:',
        cards: [
          { text: 'Needs summaries to decide quickly.' },
          { title: 'Staffing lead', text: 'Needs detail by person and position.' },
        ],
        items: [
          'Each role needs a different level of detail.',
          'A number without a definition raises questions. FTE vs. headcount, the regions and the 80% goal were the clearest examples.',
          { title: 'Looking back is not enough.', text: 'To plan capacity, they asked for forward-looking projections.' },
          'Filters can be the main obstacle. In the first round, the business group selector received the highest severity rating.',
        ],
      },
      solution: {
        items: [
          {
            title: 'Availability',
            question: 'Who is free, and when?',
            tested:
              'The completion rate was 87.5% on the first task and dropped to 50% on the task that required combining several filters at once.',
            change: 'A business group selector with multi-select and "Select all", plus a button to clear filters.',
            mockup: {
              alt: 'Mockup of the availability view in FTE',
              zoom: { caption: 'Filters: the main point of friction' },
            },
          },
          {
            title: 'Bench',
            question: 'How much capacity do we have, and when?',
            tested: 'People wanted to know what FTE and headcount meant.',
            change: 'Explanatory text, region legends, totals as percentages and three-letter months in dates.',
            mockup: {
              alt: 'Mockup of the bench view with the heat map by region and level',
              zoom: { caption: 'Heat map: reading by region and level' },
            },
          },
          {
            title: 'Costs, revenue and positions',
            question: 'Are we meeting the goal?',
            tested: 'The comparison with the previous period and the reading of the goal needed more context.',
            change:
              'Arrows against the previous period, a "Goal" label on the 80% line and a clearer title for the positions chart.',
            mockup: {
              alt: 'Mockup of the positions view with four monthly charts',
              zoom: { caption: 'Positions: the 80% goal needed a label' },
            },
          },
          {
            title: 'Demand planner',
            question: 'What demand is coming?',
            tested:
              'A view to check demand and find the relevant detail with filters by period, client and deal owner. Tested with 4 people.',
            change:
              'A descriptive name for the bottom table, a help icon on the period filter, and filters by client and by deal owner.',
            mockup: {
              alt: 'Mockup of the demand planner with filters by period, client and deal owner',
              zoom: { caption: 'Help icon: guidance on how to use the filters' },
            },
          },
        ],
      },
      results: {
        intro: [
          'The first chart was validated in a round where 16 people completed 5 tasks remotely with a clickable prototype, measured with completion rates and a 5-point attitude scale. That round set the baseline for the rest. The three following rounds were 30-minute interviews with Figma mockups, using think-aloud, tasks and questions aimed at validating the usability, accessibility and usefulness of the proposed solution.',
          'The feedback from these sessions led to design improvements that were later implemented.',
        ],
        chart: {
          title: 'Completion rate per task in the first round (16 participants)',
          goalLabel: 'Goal 100%',
          items: [{ label: 'Task 1' }, { label: 'Task 2' }, { label: 'Task 3' }, { label: 'Task 4' }, { label: 'Task 5' }],
        },
        quotes: [{}, { text: '"It’s much easier to use than the tools we have today."', author: 'Participant' }],
      },
      learnings: {
        items: [
          { title: 'Every number needs its definition.', text: 'Labels, legends and goals matter as much as the chart.' },
          { title: 'The same data looks different depending on the role.', text: 'A summary for leadership, detail for staffing.' },
          {
            title: 'Testing before building challenges what seemed obvious.',
            text: 'For example, whether "Needs more info" deserved to be a KPI.',
          },
          {
            title: 'Design within the tool.',
            text: 'Power BI has its limits, such as fixed-size cells, and you design with them.',
          },
        ],
      },
      nextSteps:
        'A forward-looking view to plan capacity, and telling filled positions apart from open ones, which was left out of the MVP.',
    },
  },

  topadengue: {
    meta: '2018 — 2020 · HCI research',
    description: 'Civic technology to help a community prevent dengue.',
    headline: 'Civic technology to help a community prevent dengue.',
    summary: 'Prevention was community work. Getting organized was a barrier.',
    imageAlt: 'TopaDengue volunteers in green T-shirts log a visit on a phone and on a paper form',
    caseStudy: {
      summary: {
        intro:
          'Volunteers in Bañado Sur, Asunción, visited homes every week to find breeding sites of the Aedes aegypti mosquito. We researched and redesigned their tools to streamline their day-to-day work, so they could spend more time on prevention and less on getting organized.',
        facts: [
          { label: 'Role', value: 'UX Researcher and Full Stack Developer' },
          { label: 'Period' },
          { label: 'Team', value: 'Researchers from the National University of Asunción and the Catholic University' },
          { label: 'Tools' },
        ],
        highlights: [
          { label: 'Up to a third of each field day went into deciding which blocks to visit.' },
          { label: 'Of volunteers found the weekly messages useful.' },
          { label: 'Scientific publications.' },
        ],
      },
      titles: { solution: 'Interventions', learnings: 'What I learned' },
      context: {
        intro:
          'TopaDengue evaluated a community mobilization program against dengue in a flood-prone neighborhood of Asunción. Trained volunteers from the neighborhood itself went door to door once a week. They recorded breeding sites on tablets and paper forms, and uploaded the data to DengueChat.',
        wideFigure: {
          alt: 'Three fieldwork photos: a record on a tablet over a paper form, volunteers checking a phone and a spreadsheet, and a group walking down a neighborhood street',
        },
      },
      problem: {
        intro: 'We found three problems:',
        items: [
          {
            title: 'The mobile app didn’t work for them.',
            text: 'It wouldn’t install on many low-end phones, took up too much space (some uninstalled it to keep their photos) and failed every one of Nielsen’s usability heuristics.',
          },
          {
            title: 'They couldn’t see the impact of their work.',
            text: 'Without knowing how many "green houses" they achieved, they lost motivation.',
          },
          {
            title: 'Planning the day was manual.',
            text: 'With folders, forms and printed maps, it took up to a third of the day.',
          },
        ],
        questions: [
          'How might we increase the number of green houses by socializing risk?',
          'How might we reduce the time spent on fieldwork logistics?',
        ],
      },
      role: {
        intro:
          'I was a UX researcher and full stack developer. I took part in the fieldwork, evaluated DengueChat’s usability, designed prototypes, implemented improvements to the platform and validated them with real users.',
        figures: [
          { alt: 'Sticky notes on a table grouped into places, navigation, inspection form and ideas' },
          { alt: 'Facilitators filling in paper forms and working on laptops during a work session' },
        ],
      },
      process: {
        items: [
          { title: 'Participant observation:', text: 'I accompanied volunteers and facilitators on their visits.' },
          { title: 'Heuristic evaluation:', text: 'I reviewed the mobile app and the website against Nielsen’s 10 heuristics.' },
          { title: 'Tool testing:', text: 'four training sessions, a field day and semi-structured interviews.' },
          { title: 'Participatory design:', text: 'prototypes iterated with facilitators.' },
          { title: 'Wizard of Oz:', text: 'we simulated automated messages by sending them by hand.' },
          { title: 'Think aloud:', text: '12 sessions to evaluate the improvements.' },
        ],
      },
      findings: {
        items: [
          { title: 'The app didn’t reach their phones.', text: 'Compatibility and storage problems.' },
          {
            title: 'Nobody understood "green houses".',
            text: 'Everyone grasped part of the concept, but no one grasped its time dimension.',
          },
          {
            title: 'They used WhatsApp, not the web.',
            text: 'Nobody visited DengueChat in their free time; the barrier was access to devices and data.',
          },
          { title: 'Logistics ate up the day.', text: 'Up to a third of it went into deciding where to go.' },
        ],
      },
      solution: {
        items: [
          {
            title: 'Data collection: ODK',
            text: 'We compared the original app, ODK Collect, NASA GLOBE Observer and Google Sheets. ODK was the best fit for the context: it works offline, takes up little space and can be configured without coding. The same flow works in the field and for digitizing paper forms, with automatic sync to DengueChat. This let us focus development on a single sync module.',
            figure: {
              alt: 'Three ODK Collect screens: the main menu, a date picker and questions from the breeding-site form',
            },
          },
          {
            title: 'WhatsApp messages',
            text: 'We designed three types of weekly message: informative, educational and motivational. We chose WhatsApp Business over Twilio because it was free and transparent to users. We tested it with Wizard of Oz: 48 messages to 32 volunteers between March and August 2019. 71% found them useful. Informative and educational messages were the most valued; motivational ones barely came up in open-ended answers.',
            figure: { alt: 'Examples of TopaDengue WhatsApp messages: educational, active and informative' },
          },
          {
            title: 'Platform and logistics',
            text: 'I designed a map to schedule field days. Each block shows its number of houses, infestation level, green houses, date of the last visit and number of visits, and lets you assign volunteers. Points now reward the whole group assigned to a block when green houses appear, not just the person who uploaded the data. We also added a landing page with photos and videos, shareable content for social media and a points ranking.',
            figure: {
              alt: 'DengueChat map for scheduling routes: blocks are color-coded and a window shows houses, breeding sites, visits and the option to assign volunteers',
            },
          },
        ],
      },
      results: {
        intro:
          'In 12 think-aloud sessions (4 facilitators and 8 volunteers), we compared the original version with the new one:',
        items: [
          'Facilitators and volunteers saw the module as a good way to organize their work.',
          'They went from walking the blocks in order to deciding based on how many times each one had been visited.',
          'Volunteers with no experience managed to organize a field day without relying on knowledge of the area.',
        ],
        comparison: {
          value: '45.2% → 54.8%',
          text: 'The share of visits rose between April and July from 2018 to 2019, with fewer volunteers.',
        },
        figures: [{ alt: 'Test sessions: group A uses the paper version and group B the new version of DengueChat' }],
      },
      learnings: {
        items: [
          'The bottleneck wasn’t the app; it was logistics.',
          'An existing tool can be a better choice than investing time and resources in building your own.',
          {
            title: 'In a community, the channel matters:',
            text: 'WhatsApp and in-person meetings worked better for organizing volunteers than posting notifications on the web.',
          },
          {
            title: 'Design for the device people already use:',
            text: 'tablets worked better than laptops because people were familiar with touch screens.',
          },
        ],
        note: {
          label: 'An important limitation',
          text: 'The new designs were introduced at the end of the program. These results still need to be replicated in the field.',
        },
      },
      nextSteps: {
        items: [
          'A controlled experiment to measure the role of notifications.',
          'Explore how technology can support the in-person meetings at the start and end of each field day.',
        ],
      },
    },
  },
}
