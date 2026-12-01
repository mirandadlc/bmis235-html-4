'use strict';

const chapters = ['Chapter 7', 'Chapter 11', 'ESG'];
const cards = [
    [0, 'Contribution margin', 'Sales revenue − variable expenses', 'The amount available to cover fixed expenses and profit.', 'Use before subtracting fixed expenses or when calculating the contribution lost from displaced sales.'],
    [0, 'Segment margin', 'Contribution margin − traceable fixed expenses', 'A segment’s contribution toward common fixed expenses and company profit.', 'Use to evaluate a segment before common overhead. Check avoidability separately for decisions.'],
    [0, 'Company NOI', 'Total segment margins − common fixed expenses', 'Net operating income after company-wide fixed expenses.', 'Use after finding each segment margin. Subtract common expenses once at company level.'],
    [0, 'Traceable and common fixed expenses', 'Traceable expenses are attributable to a segment. Common expenses support multiple segments.', 'Traceability depends on the segment being analyzed.', 'Use this distinction to construct segmented statements. Determine what can disappear over the decision horizon separately.'],
    [1, 'Drop impact', 'Avoidable fixed expenses saved − contribution margin lost + other net relevant effects', 'The change in NOI from dropping a segment.', 'Use for keep/drop decisions. Include spare capacity benefits or effects on other segments when applicable.'],
    [1, 'Make or buy', 'Compare avoidable manufacturing costs + opportunity cost of making against purchase costs', 'The lower relevant cost is financially preferable.', 'Use when sourcing the same quantity and quality. Alternatively, credit the benefit to buying once.'],
    [1, 'Constrained resource', 'Unit contribution margin ÷ units of scarce resource per unit', 'Contribution generated per unit of bottleneck capacity.', 'Use to rank products with one binding constraint, subject to demand limits and feasible production quantities.'],
    [1, 'Process further', 'Final sales value − split-off sales value − additional processing cost', 'The incremental profit from processing.', 'Use after split-off. Joint costs already incurred or identical between alternatives cancel.'],
    [1, 'Special order', 'Order revenue − incremental costs − contribution lost from displaced sales', 'The incremental profit from taking the order.', 'Use for a one-time order. Check idle capacity, one-time expenses, and lost regular sales.'],
    [1, 'Differential analysis', 'Change in revenue − change in cost', 'The incremental profit of one alternative relative to another.', 'Use future amounts that differ. Ignore sunk and unchanged costs.'],
    [1, 'Opportunity cost', 'Benefit from the best alternative forgone', 'A sacrifice that may never appear in the accounting records.', 'Include it once when an alternative consumes capacity with another profitable use.'],
    [2, 'ESG classifications', 'Environmental: natural systems. Social: people. Governance: oversight and controls.', 'A way to classify issues by their main subject.', 'Use the dominant issue and recognize that one event can have multiple ESG dimensions.'],
    [2, 'Stakeholders and shareholders', 'Shareholders own equity. Stakeholders affect or are affected by the business.', 'Shareholders are one stakeholder group.', 'Use when mapping whose interests a business decision affects.'],
    [2, 'Financial and impact materiality', 'Financial: sustainability risks or opportunities for the firm. Impact: significant effects on people or the environment.', 'Two perspectives that can overlap.', 'Use both perspectives when an assessment calls for double materiality.'],
    [2, 'Externalities', 'Unpriced benefits or costs borne by third parties', 'Positive externalities benefit third parties. Negative externalities burden them.', 'Use when a decision affects people outside the transaction.'],
    [2, 'Materiality assessment', 'Identify issues, gather evidence and stakeholder perspectives, prioritize significant topics, and revisit.', 'A structured way to decide which sustainability issues deserve attention.', 'Use both lenses where applicable and document the evidence and thresholds.']
];

// Each item has a topic, difficulty, scenario, answer choices, key, feedback and optional formula.
const q = (chapter, level, prompt, options, key, why, formula) =>
    ({ chapter, level, prompt, options, key, why, formula });
const review = [
    q(0, 1, 'A bike repair shop earns $18,000 in service revenue and incurs $7,000 in variable parts and labor. What is contribution margin?', ['$7,000', '$11,000', '$18,000'], 1, '$18,000 − $7,000 = $11,000 available to cover fixed expenses and profit.', 0),
    q(0, 1, 'Two clinics share the salary of a corporate payroll manager. How should the salary appear on their segmented statement?', ['Traceable to the larger clinic', 'As a variable expense', 'As a common fixed expense'], 2, 'The corporate manager supports both clinics. Deduct this fixed expense at company level.'),
    q(0, 1, 'A cafe collects $9,000 in dine-in sales and $4,000 in takeout sales. What is total sales revenue?', ['$13,000', '$5,000', '$9,000'], 0, 'Both channels generate revenue. $9,000 + $4,000 = $13,000.'),
    q(0, 2, 'A field service segment has $42,000 contribution margin and $16,000 traceable fixed expenses. Its internal report also assigns $8,000 corporate overhead. What is segment margin?', ['$18,000', '$26,000', '$34,000'], 1, '$42,000 − $16,000 = $26,000. Assigned common overhead belongs below total segment margins.', 1),
    q(0, 2, 'An online shop has $52,000 sales and $31,000 contribution margin. What are its variable expenses?', ['$31,000', '$83,000', '$21,000'], 2, 'Rearrange the contribution margin equation. $52,000 − $31,000 = $21,000.', 0),
    q(0, 2, 'A hotel has $33,000 room segment margin and $12,000 event segment margin. Common fixed expenses are $20,000. What is company NOI?', ['$25,000', '$45,000', '$5,000'], 0, '$33,000 + $12,000 − $20,000 = $25,000.', 2),
    q(0, 3, 'A design firm has segment margins of $48,000 and −$6,000. Company NOI is $25,000. How much common fixed expense did it incur?', ['$29,000', '$17,000', '$23,000'], 1, 'Net segment margins total $42,000. $42,000 − $25,000 = $17,000.', 2),
    q(0, 3, 'A retailer has $29,000 online contribution margin and $11,000 online traceable fixed expenses. Stores have $22,000 contribution margin and $7,000 traceable fixed expenses. Headquarters costs $12,000. What is NOI?', ['$33,000', '$15,000', '$21,000'], 2, 'Segment margins are $18,000 and $15,000. Subtract $12,000 from $33,000 to get $21,000.', 2),
    q(1, 1, 'A ceramic studio paid $4,000 last month for a feasibility report. It now has to decide whether to buy a kiln. What is the report fee?', ['Sunk cost', 'Opportunity cost', 'Avoidable fixed cost'], 0, 'The report fee was already incurred and stays the same in every alternative.'),
    q(1, 1, 'A print shop can rent out an idle press for $900 net per month or use it for a custom job. What is the opportunity cost of using the press?', ['$0', '$900 per month', 'The original press price'], 1, 'Using the press for the job sacrifices the $900 net rental benefit.'),
    q(1, 2, 'A gallery would save $8,000 of fixed expense by closing a kiosk but lose $11,000 contribution margin. What is the monthly NOI change from closing?', ['+$3,000', '−$11,000', '−$3,000'], 2, '$8,000 saved − $11,000 lost = −$3,000. Keep the kiosk on these facts.', 4),
    q(1, 2, 'A cider maker can sell juice for $12,000 now or bottle it for $18,000 after another $4,500 of costs. What is the gain from processing?', ['$1,500', '$6,000', '$13,500'], 0, '$18,000 − $12,000 − $4,500 = $1,500. The current selling value is forgone.', 7),
    q(1, 2, 'A studio has idle capacity for 80 custom bags at $25 each. Variable cost is $16 each, and the order requires a $300 setup. What is the incremental profit?', ['$720', '$420', '$1,700'], 1, '80 × ($25 − $16) − $300 = $420. Spare capacity means no lost regular contribution.', 8),
    q(1, 3, 'A cabinet shop earns $48 per desk using 3 machine hours and $30 per shelf using 1.5 hours. These amounts are unit contribution margins. Which product gets machine time first?', ['Desks at $48 per hour', 'Desks at $16 per hour', 'Shelves at $20 per hour'], 2, 'Desks earn $48 ÷ 3 = $16 per hour. Shelves earn $30 ÷ 1.5 = $20 per hour.', 6),
    q(1, 3, 'A pump maker can buy parts for $45,000 or make them for $36,000 variable cost and $5,000 avoidable supervision. Buying frees space to earn $7,000 net. What is the advantage of buying?', ['$3,000', '$10,000', '−$4,000'], 0, 'Making has a relevant cost of $36,000 + $5,000 + $7,000 = $48,000. Buying costs $45,000. Count the space benefit once.', 5),
    q(1, 3, 'A laundry can switch delivery providers. The new provider reduces fees by $6,000 and adds $2,000 in handling. A $3,000 annual insurance bill is unchanged. What is the annual NOI impact?', ['$1,000', '$4,000', '$7,000'], 1, 'Fees saved of $6,000 less the $2,000 new expense give a $4,000 improvement. Insurance cancels.', 9),
    q(2, 1, 'A logistics firm funds independent audits of executive compensation. Which pillar is most directly involved?', ['Environmental', 'Social', 'Governance'], 2, 'Executive accountability and oversight are governance issues.'),
    q(2, 1, 'Neighbors of a brewery experience nighttime delivery noise. Which description fits?', ['Negative externality', 'Positive externality', 'Dividend'], 0, 'The neighbors bear a cost from a transaction they are outside of.'),
    q(2, 1, 'A shoe factory employs a worker who owns no company stock. What is the worker?', ['Shareholder only', 'Stakeholder', 'Neither'], 1, 'Working conditions and pay affect the worker. Equity ownership is required to be a shareholder.'),
    q(2, 2, 'Drought raises the water rates a nursery expects to pay. Which materiality lens addresses the effect on its cash flows?', ['Impact materiality', 'Stakeholder mapping', 'Financial materiality'], 2, 'The question asks how a sustainability issue affects the company financially.'),
    q(2, 2, 'A paper mill’s untreated wastewater harms downstream fish habitat. Which lens evaluates the damage to the habitat?', ['Impact materiality', 'Financial materiality', 'Shareholder return'], 0, 'This lens focuses on the company’s effects on people and the environment.'),
    q(2, 2, 'A grocery chain trains suppliers in food safety. Nearby markets copy the freely shared methods and see fewer illnesses. What is the resulting community benefit?', ['Sunk cost', 'Positive externality', 'Negative externality'], 1, 'People outside the original supplier relationship benefit from safer food.'),
    q(2, 3, 'A parcel company wants to prioritize driver safety. Which action gives it the strongest initial evidence?', ['Rank the issue by stock price alone', 'Count only complaints from executives', 'Review incident data and consult drivers and contractors'], 2, 'Operational data and consultation capture how serious the impacts are and who is affected.'),
    q(2, 3, 'A port operator pollutes shoreline habitat and faces credible cleanup liabilities. Which approach captures both concerns?', ['Assess both materiality lenses', 'Assess only shareholder ownership', 'Assess financial materiality alone'], 0, 'Habitat damage is an outward impact. Cleanup liabilities can affect the operator’s finances.')
];

// Each form samples the same six skills, in the same order and at the same difficulty.
const assessments = {
    baseline: [
        q(0, 1, 'A florist has $27,000 sales and $17,000 variable expenses. What is contribution margin?', ['$44,000', '$10,000', '$17,000'], 1, '$27,000 − $17,000 = $10,000.', 0),
        q(0, 2, 'A tutoring firm has $15,000 and $19,000 in segment margins and $9,000 in common fixed expenses. What is company NOI?', ['$34,000', '$16,000', '$25,000'], 2, '$15,000 + $19,000 − $9,000 = $25,000.', 2),
        q(1, 2, 'A rental counter loses $13,000 contribution margin if closed and saves $9,000 fixed expenses. What is the impact of closing?', ['−$4,000', '+$4,000', '−$13,000'], 0, '$9,000 − $13,000 = −$4,000.', 4),
        q(1, 3, 'A radio company can make cases for $30,000 variable cost plus $5,000 avoidable fixed cost. Buying costs $39,000 and frees capacity worth $6,000 net. What is the advantage of buying?', ['−$4,000', '$2,000', '$8,000'], 1, 'Making costs $41,000 including the $6,000 capacity benefit forgone. Buying costs $39,000.', 5),
        q(2, 1, 'A hotel adopts an independent board review of related-party contracts. Which pillar does this chiefly address?', ['Social', 'Governance', 'Environmental'], 1, 'Independent oversight of conflicts of interest is governance.'),
        q(2, 2, 'A quarry degrades nearby habitat and faces future remediation expenses. Which lenses together address both outcomes?', ['Financial and impact materiality', 'Financial materiality only', 'Impact materiality only'], 0, 'Habitat damage is an impact and remediation expense is a financial effect.')
    ],
    final: [
        q(0, 1, 'A food truck has $38,000 sales and $24,000 variable expenses. What is contribution margin?', ['$14,000', '$62,000', '$24,000'], 0, '$38,000 − $24,000 = $14,000.', 0),
        q(0, 2, 'A delivery firm has $17,000 and $22,000 in segment margins and $11,000 in common fixed expenses. What is company NOI?', ['$39,000', '$28,000', '$50,000'], 1, '$17,000 + $22,000 − $11,000 = $28,000.', 2),
        q(1, 2, 'A juice bar loses $16,000 contribution margin if closed and saves $10,000 fixed expenses. What is the impact of closing?', ['+$6,000', '−$16,000', '−$6,000'], 2, '$10,000 − $16,000 = −$6,000.', 4),
        q(1, 3, 'An appliance company can make trays for $29,000 variable cost plus $4,000 avoidable fixed cost. Buying costs $36,000 and frees capacity worth $8,000 net. What is the advantage of buying?', ['$5,000', '−$3,000', '$13,000'], 0, 'Making costs $41,000 including the $8,000 capacity benefit forgone. Buying costs $36,000.', 5),
        q(2, 1, 'A warehouse adds independent audit committee approval for contracts involving executives. Which pillar does this chiefly address?', ['Environmental', 'Social', 'Governance'], 2, 'The policy governs oversight and management conflicts of interest.'),
        q(2, 2, 'A chemical plant damages a river and faces future cleanup expenses. Which lenses together address both outcomes?', ['Impact materiality only', 'Financial and impact materiality', 'Financial materiality only'], 1, 'River damage is an impact and cleanup expense is a financial effect.')
    ]
};

const segmented = (title, background, names, sales, variable, fixed, common) => {
    const cm = sales.map((value, i) => value - variable[i]);
    const margins = cm.map((value, i) => value - fixed[i]);
    const total = numbers => numbers[0] + numbers[1];
    const noi = total(margins) - common;
    const high = Number(margins[1] > margins[0]);
    const row = (label, values) => [label, ...values, total(values)];
    return {
        title, chapter: 0, background,
        headers: ['Monthly income statement ($)', ...names, 'Company'],
        rows: [
            row('Sales revenue', sales), row('Variable expenses', variable),
            ['Contribution margin', { answer: cm[0] }, cm[1], total(cm)],
            row('Traceable fixed expenses', fixed),
            ['Segment margin', margins[0], { answer: margins[1] }, total(margins)],
            ['Common fixed expenses', '—', '—', common],
            ['Net operating income', '—', '—', { answer: noi }]
        ],
        relevant: ['Sales, variable, traceable and common expenses at their appropriate levels', 'Sales alone', 'Only common fixed expenses'],
        relevantKey: 0, formula: 2, formulaPrompt: 'Which formula completes the company NOI row?',
        recommendations: names.map(name => 'Investigate ' + name + ' first for improvement'),
        recommendationKey: 1 - high,
        hint: 'Work down each segment separately. Shared overhead applies once after the segment margins are combined.',
        steps: [
            ...names.map((name, i) => `${name}: ${sales[i]} − ${variable[i]} = ${cm[i]} contribution margin. ${cm[i]} − ${fixed[i]} = ${margins[i]} segment margin.`),
            `Company NOI = ${margins[0]} + ${margins[1]} − ${common} = ${noi}.`,
            `${names[1 - high]} contributes less toward shared expenses. Investigating that segment first can identify ways to raise company NOI. Closing it requires a separate avoidability analysis.`
        ],
        comparison: { headers: ['Comparable measure ($)', ...names], rows: [
            ['Contribution margin', ...cm], ['Segment margin', ...margins]
        ] }
    };
};

const businesses = [
    segmented('Cedar Lane Cycles', 'A Spokane neighborhood bike shop tracks repairs and rentals separately. Its owner has time to review one service line for cost and pricing improvements this month.', ['Repairs', 'Rentals'], [54000, 32000], [23000, 16000], [12000, 9000], 11000),
    segmented('Brightwater Learning', 'A tutoring company runs in-person sessions and virtual cohorts. Management wants to investigate the smaller contributor to shared expenses before updating next term’s pricing.', ['In person', 'Virtual'], [46000, 39000], [26500, 14000], [15500, 10000], 8500),
    {
        title: 'North Pier Outfitters', chapter: 1,
        background: 'North Pier rents paddleboards and sells outdoor gear. Management can convert the rental counter into display space this season. The display would generate $3,000 net contribution from additional gear sales.',
        headers: ['Seasonal amounts ($)', 'Amount'], rows: [['Rental sales', 42000], ['Rental variable expenses', 25000], ['Avoidable rental staffing', 11000], ['Corporate overhead that continues', 8000], ['Net contribution from new display', 3000]],
        relevant: ['Rental contribution, avoidable staffing, display contribution', 'Rental sales and continuing corporate overhead only', 'Avoidable staffing alone'], relevantKey: 0, formula: 4,
        numberPrompt: 'Change in NOI from dropping rentals ($)', number: -3000,
        recommendations: ['Drop rentals', 'Keep rentals'], recommendationKey: 1,
        hint: 'Compare the contribution lost with both financial benefits of closing the counter.',
        steps: ['Rental contribution is $42,000 − $25,000 = $17,000.', 'Dropping avoids $11,000 and creates $3,000 in display contribution. Continuing corporate overhead cancels.', 'Dropping changes NOI by $11,000 + $3,000 − $17,000 = −$3,000. Keeping rentals preserves $3,000.'],
        comparison: { headers: ['Relevant amount ($)', 'Keep', 'Drop'], rows: [['Rental contribution', 17000, 0], ['Rental staffing', -11000, 0], ['New display contribution', 0, 3000], ['Net contribution', 6000, 3000]] }
    },
    {
        title: 'Juniper Valve Works', chapter: 1,
        background: 'Juniper needs 2,000 valve caps this quarter. A qualified supplier offers the same quality and delivery terms. Outsourcing frees enough capacity to take a separate machining job.',
        headers: ['Quarterly amounts ($)', 'Amount'], rows: [['Variable manufacturing', 26000], ['Avoidable tooling lease', 4000], ['Continuing factory insurance', 3500], ['Supplier quote for 2,000', 34000], ['Net profit from freed capacity', 6500]],
        relevant: ['Supplier quote, variable manufacturing, lease, and forgone job', 'Continuing insurance and supplier quote', 'Supplier quote and variable manufacturing only'], relevantKey: 0, formula: 5,
        numberPrompt: 'Cost advantage of buying ($)', number: 2500,
        recommendations: ['Buy the caps', 'Make the caps'], recommendationKey: 0,
        hint: 'You can treat the forgone job as a cost of making. If you do, leave the purchase quote as stated.',
        steps: ['Making costs $26,000 + $4,000 before the capacity trade-off.', 'Making also sacrifices $6,500 net, bringing its relevant cost to $36,500. Buying costs $34,000 in this comparison.', 'Buying saves $36,500 − $34,000 = $2,500. Continuing insurance cancels.'],
        comparison: { headers: ['Relevant costs ($)', 'Make', 'Buy'], rows: [['Cash costs', 30000, 34000], ['Capacity benefit forgone', 6500, 0], ['Total relevant cost', 36500, 34000]] }
    },
    {
        title: 'Morrow Millworks', chapter: 1,
        background: 'A small mill has 60 finishing hours available this week. Both products have enough orders to use the entire capacity. Finishing is the only bottleneck and fixed costs are unchanged.',
        headers: ['Per unit', 'Benches', 'Planters'], rows: [['Sales price ($)', 180, 104], ['Variable expense ($)', 96, 47], ['Finishing hours', 4, 2]],
        relevant: ['Contribution per unit and hours per unit', 'Sales price per unit only', 'Shared fixed expenses'], relevantKey: 0, formula: 6,
        numberPrompt: 'Planter contribution per finishing hour ($)', number: 28.5,
        recommendations: ['Use the hours on benches', 'Use the hours on planters'], recommendationKey: 1,
        hint: 'Compare the profit contribution from one finishing hour under each option.',
        steps: ['Benches earn ($180 − $96) ÷ 4 = $21 per hour.', 'Planters earn ($104 − $47) ÷ 2 = $28.50 per hour.', 'Sixty hours yield $1,710 from planters versus $1,260 from benches. Planters add $450 of contribution.'],
        comparison: { headers: ['Use of 60 hours', 'Benches', 'Planters'], rows: [['Units finished', 15, 30], ['Contribution per hour ($)', 21, 28.5], ['Total contribution ($)', 1260, 1710]] }
    },
    {
        title: 'Rainshadow Orchard', chapter: 1,
        background: 'Rainshadow has pressed a batch of apples. A wholesaler will buy the juice now, or the orchard can turn the same batch into shelf-stable concentrate. Both prices are firm.',
        headers: ['Batch amounts ($)', 'Amount'], rows: [['Sales value as juice', 14000], ['Sales value as concentrate', 20800], ['Additional evaporation and packing', 5700], ['Pressing costs already incurred', 4100]],
        relevant: ['Both sales values and added processing expense', 'Both sales values and sunk pressing expense', 'Final sales value and sunk pressing expense'], relevantKey: 0, formula: 7,
        numberPrompt: 'Incremental profit from processing further ($)', number: 1100,
        recommendations: ['Process into concentrate', 'Sell the juice now'], recommendationKey: 0,
        hint: 'Start at the point where the orchard has both options available.',
        steps: ['Processing increases revenue by $20,800 − $14,000 = $6,800.', 'The incremental processing expense is $5,700. The $4,100 pressing cost is sunk.', 'Processing adds $6,800 − $5,700 = $1,100 in profit.'],
        comparison: { headers: ['Relevant amounts ($)', 'Sell juice', 'Process'], rows: [['Revenue', 14000, 20800], ['Added processing cost', 0, -5700], ['Net proceeds', 14000, 15100]] }
    },
    {
        title: 'Electric Finch Printing', chapter: 1,
        background: 'A museum requests a one-time order for 300 posters at $9.50 each. The print shop has room for 240 without displacing its regular business, and each of the remaining 60 posters replaces one regular poster. The order also requires a custom proof.',
        headers: ['Operating data', 'Amount'], rows: [['Order quantity', 300], ['Order price per poster ($)', 9.5], ['Variable cost per special poster ($)', 6], ['Proof cost ($)', 250], ['Regular posters displaced', 60], ['Regular contribution per poster ($)', 8]],
        relevant: ['Order revenue, production and proof costs, regular contribution lost', 'Order revenue and shared rent', 'Order revenue and regular sales revenue lost'], relevantKey: 0, formula: 8,
        numberPrompt: 'Incremental profit from accepting ($)', number: 320,
        recommendations: ['Decline the order', 'Accept the order'], recommendationKey: 1,
        hint: 'Displaced posters cost the margin the shop would have earned on them.',
        steps: ['Special order margin before the proof is 300 × ($9.50 − $6) = $1,050.', 'The new proof costs $250. Displaced contribution is 60 × $8 = $480.', 'Accepting adds $1,050 − $250 − $480 = $320 in profit.'],
        comparison: { headers: ['Change relative to normal operations ($)', 'Decline', 'Accept'], rows: [['Order revenue', 0, 2850], ['Order variable and proof costs', 0, -2050], ['Regular contribution lost', 0, -480], ['Net change', 0, 320]] }
    },
    {
        title: 'Willow Route Supply', chapter: 1,
        background: 'A medical supply distributor is deciding whether to outsource a delivery route. Service quality and safety are identical under both options. Its insurer confirms that the current contract stays in force either way.',
        headers: ['Annual expenses ($)', 'Amount'], rows: [['Driver wages and fuel eliminated if outsourced', 51000], ['Fleet insurance that continues', 9000], ['Carrier fee', 46500], ['New shipment monitoring', 6200], ['Routing study already paid for', 2000]],
        relevant: ['Driver and fuel savings, carrier fee, monitoring', 'Insurance and study', 'Only carrier fee and driver savings'], relevantKey: 0, formula: 9,
        numberPrompt: 'NOI change from outsourcing ($)', number: -1700,
        recommendations: ['Outsource the route', 'Keep the route in-house'], recommendationKey: 1,
        hint: 'Add all new costs to the carrier quote, then compare against the costs that disappear.',
        steps: ['Outsourcing eliminates $51,000 in costs.', 'The fee plus monitoring totals $46,500 + $6,200 = $52,700. Continuing insurance and the sunk study cancel.', 'Outsourcing reduces NOI by $1,700. Keeping the route avoids that expense increase.'],
        comparison: { headers: ['Relevant annual costs ($)', 'In-house', 'Outsource'], rows: [['Driver wages and fuel', 51000, 0], ['Carrier and monitoring', 0, 52700], ['Total', 51000, 52700]] }
    },
    {
        title: 'Brookglass Beverage Co.', chapter: 2,
        background: 'A beverage plant can install filters to cut measurable river pollution and reduce expected compliance and remediation costs. Downstream anglers and residents have raised concerns. An assessment must capture effects on the river and on the company.',
        headers: ['Annual decision data', 'Amount'], rows: [['Expected compliance and remediation savings ($)', 56000], ['Annualized filter cost ($)', 38000], ['Estimated pollutant reduction (kg)', 120], ['Prior engineering survey, already paid ($)', 8000]],
        relevant: ['Expected savings, annualized filter cost, and downstream effects', 'Survey cost and shareholders alone', 'Expected savings only'], relevantKey: 0, formula: 9,
        numberPrompt: 'Expected annual financial gain from installing filters ($)', number: 18000,
        recommendations: ['Install filters and record both materiality lenses', 'Keep current operations because the survey was already paid'], recommendationKey: 0,
        hint: 'Evaluate the annual financial change and the effect on the river independently.',
        steps: ['Use the $56,000 expected savings and $38,000 annualized project cost. The historical survey is sunk.', 'Expected financial improvement is $56,000 − $38,000 = $18,000 per year.', 'Reducing pollution by 120 kg addresses a negative environmental externality. Document the financial exposure and assess habitat and community impacts with downstream stakeholders.'],
        comparison: { headers: ['Annual comparison', 'Current', 'Install'], rows: [['Compliance savings ($)', 0, 56000], ['Filter cost ($)', 0, -38000], ['Financial gain ($)', 0, 18000], ['Pollutant reduction (kg)', 0, 120]] }
    },
    {
        title: 'Copperlight Distribution', chapter: 2,
        background: 'Copperlight is considering a paid ergonomic training program for employees and contractors. A pilot suggests lower injury-related expenses and fewer injuries. The board wants a materiality assessment supported by both financial forecasts and worker input.',
        headers: ['Annual estimates', 'Amount'], rows: [['Expected injury-related expense savings ($)', 51000], ['Program cost ($)', 34000], ['Expected injuries prevented', 9], ['Prior year marketing expense ($)', 19000]],
        relevant: ['Program cost, expected savings, worker and contractor safety evidence', 'Marketing expense and dividend history', 'Program cost and shareholder count only'], relevantKey: 0, formula: 9,
        numberPrompt: 'Expected annual financial gain from training ($)', number: 17000,
        recommendations: ['Focus on shareholder views and skip training', 'Fund training and monitor safety outcomes with workers'], recommendationKey: 1,
        hint: 'Identify the affected people and compare annual program cost with expected savings.',
        steps: ['Training’s expected financial gain is $51,000 − $34,000 = $17,000 per year.', 'Worker safety is chiefly a social issue. The nine expected injuries prevented are an outward impact even where savings are already captured.', 'Fund the program on the stated assumptions. Gather worker and contractor input and ask the board to monitor financial and safety results against the estimates.'],
        comparison: { headers: ['Annual comparison', 'Current', 'Training'], rows: [['Injury-related savings ($)', 0, 51000], ['Program cost ($)', 0, -34000], ['Financial gain ($)', 0, 17000], ['Expected injuries prevented', 0, 9]] }
    }
];
