const host = 'https://hostplus.com.au';
const member = host + '/members/manage-your-super/tools-to-manage-your-super/log-in-to-member-online';
const grow = host + '/members/manage-your-super/grow/make-contributions-to-your-super';
const plan = host + '/members/manage-your-super/life-changes/retirement';
const costs = host + '/members/retirement/plan-your-retirement/how-much-super-do-you-need';
const ttr = host + '/members/retirement/retirement-accounts/transition-to-retirement';
const insurance = host + '/members/manage-your-super/manage-your-insurance';
const gov = 'https://www.servicesaustralia.gov.au';

export const sections = [
  {
    id: 'super', name: 'Your super', title: 'Is your super in good shape?',
    intro: 'Check your account, investments and beneficiaries, and explore ways to grow your super.',
    tasks: [
      ['a1', 'Manage your account online', 'You’ve worked hard for your super. Managing it online makes it easy to check your balance and keep track of your account.', 'Log in to Member Online to access your super account.', 'Log in to Member Online', member],
      ['a2', 'Find your lost super', 'If your fund can’t contact you or your account is inactive, your super may be transferred to the Australian Taxation Office (ATO).', 'Search for any lost super you might have.', 'Find lost super', host + '/members/manage-your-super/grow/find-lost-super'],
      ['a3', 'Consider combining your super', 'Bringing your super together could save you fees. It can be harder once you retire. Check what would happen to your existing insurance before you decide.', 'Find out how to bring your super into one account.', 'Explore combining your super', host + '/members/manage-your-super/grow/consolidate-super'],
      ['a4', 'Review your investments', 'Investment returns can make up a substantial share of your super at retirement. In one example, Aware Super modelled that returns could make up 50% of a retirement balance.', 'Log in to Member Online or use the Hostplus app to check your investment option.', 'Check your investments in Member Online', member, 'Aware Super modelling, September 2025', 'https://aware.com.au/member/retirement/plan-your-retirement/make-the-right-investment-choice'],
      ['a5', 'Nominate your beneficiaries', 'Nominating beneficiaries lets you tell your fund who you want to receive your super when you die.', 'Check who you’ve nominated, or find out how to make a nomination.', 'Explore beneficiary nominations', host + '/members/manage-your-super/life-changes/nominate-a-beneficiary'],
      ['a6', 'Boost your super', 'Putting extra money into super can grow your retirement savings.', 'Explore ways to add to your super before retirement.', 'Explore ways to add to your super', grow]
    ]
  },
  {
    id: 'lifestyle', name: 'Your retirement lifestyle', title: 'What does retirement mean for you?',
    intro: 'Think about how you’d like to spend your time and who you’d like to share it with.',
    tasks: [
      ['b1', 'Start planning your retirement', 'How you spend your time in retirement is up to you.', 'Get tips and inspiration for your retirement plan.', 'Explore retirement planning', plan],
      ['b2', 'Explore your purpose in retirement', 'A sense of purpose can make a difference to how you feel in retirement.', 'Find out how other people spend their time in retirement.'],
      ['b3', 'Think about your daily routine', 'Your everyday routine can matter just as much as the big things you want to do.', 'Consider what a typical day in retirement might look like.'],
      ['b4', 'Talk to family and friends', 'Making time for relationships can make a big difference to your retirement.', 'Talk to family and friends about your retirement plans.', 'Read about planning for retirement', plan],
      ['b5', 'Consider downsizing', 'If you’re eligible, downsizing your home can be a tax-effective way to add to your super.', 'Learn how downsizer contributions work.', 'Learn about downsizer contributions', 'https://moneysmart.gov.au/grow-your-super/downsizer-super-contributions']
    ]
  },
  {
    id: 'timing', name: 'When to retire', title: 'Do you have a retirement date in mind?',
    intro: 'Think about when you’d like to stop working or cut back, and when you can access your super.',
    tasks: [
      ['c1', 'Check when you can access your super', 'You need to meet certain requirements before you can access your super.', 'Find out when you can withdraw your super.', 'See when you can access your super', host + '/members/retirement/plan-your-retirement/access-your-super'],
      ['c2', 'Check your Age Pension eligibility', 'Eligibility depends on your age, residency, income and assets.', 'Check whether you could qualify for the Age Pension.', 'Check Age Pension eligibility', gov + '/who-can-get-age-pension?context=22526'],
      ['c3', 'Talk to your employer', 'If you’re thinking about reducing your hours or changing roles, your employer or HR team can explain your options.', 'Check your workplace policies, enterprise bargaining agreement (EBA) or leave entitlements.'],
      ['c4', 'Decide how you’ll stop working', 'You might want to work fewer hours or change jobs before you retire completely.', 'Explore what a gradual transition to retirement could look like.', 'Explore transitioning to retirement', ttr]
    ]
  },
  {
    id: 'savings', name: 'Your retirement savings', title: 'How much super do you need to save?',
    intro: 'Start with what you’ve saved and see how it might support the retirement you want.',
    tasks: [
      ['d1', 'Check your current super balance', 'Knowing how much super you have today is a good starting point.', 'Log in to Member Online or use the Hostplus app to check your balance.', 'Check your balance in Member Online', member],
      ['d2', 'Work out how much super you might need', 'How much you need depends on the lifestyle you want in retirement. A projection can help you see how your savings are tracking against that goal.', 'Use the Hostplus Retirement Projection Calculator to see how your super, any Age Pension and other income could support your retirement.', 'Open the Retirement Projection Calculator', 'https://hostplus.gbsau.com/supermodeller-v3/'],
      ['d3', 'Boost your retirement savings', 'Having more super when you retire can give you more choices.', 'Explore ways you could grow your savings now.', 'Explore ways to grow your savings', grow]
    ]
  },
  {
    id: 'income', name: 'Your retirement income', title: 'How much retirement income will you need?',
    intro: 'Estimate what you’ll spend and check whether government support could help.',
    tasks: [
      ['e1', 'Plan your budget', 'A budget can help you plan and manage your spending in retirement.', 'Use the Moneysmart budget planner to estimate what you expect to spend.', 'Open the Moneysmart budget planner', 'https://moneysmart.gov.au/budgeting/budget-planner'],
      ['e2', 'Estimate how much income you’ll need', 'Knowing how much you might need can help you plan your finances around the lifestyle you want.', 'Use the Hostplus Retirement Cost Calculator to estimate what your lifestyle might cost.', 'Explore the Retirement Cost Calculator', costs],
      ['e3', 'Learn how to claim the Age Pension', 'Around 2.6 million Australians aged 65 and over received the Age Pension in March 2023. If you think you may be eligible, you can claim up to 13 weeks before you turn 67. Applying early can help you avoid a gap in payments.', 'Learn how to prepare and submit your claim through Services Australia.', 'Find out how to claim the Age Pension', gov + '/how-to-claim-age-pension?context=22526', 'Australian Institute of Health and Welfare, September 2023', 'https://www.aihw.gov.au/getmedia/3fd1c2dd-caab-4c3e-941a-15149574c442/australias-welfare-topic-summaries-2023.pdf#page=222'],
      ['e4', 'Check the Commonwealth Seniors Health Card', 'If you don’t qualify for the Age Pension now, you may qualify later. You could also check whether you’re eligible for the Commonwealth Seniors Health Card.', 'Check the card’s eligibility rules and how to claim.', 'Explore the Commonwealth Seniors Health Card', gov + '/commonwealth-seniors-health-card']
    ]
  },
  {
    id: 'tax', name: 'Tax and retirement accounts', title: 'Tax and retirement accounts',
    intro: 'Explore how you could draw an income from your super and what that might mean for tax.',
    tasks: [
      ['f1', 'Explore a transition to retirement account', 'A transition to retirement account could support you if you reduce your work hours. If you keep working, you may be able to grow your super through extra contributions and potentially pay less tax.', 'Learn how a Hostplus Transition to Retirement account works.', 'Explore a Transition to Retirement account', ttr],
      ['f2', 'Explore an account-based pension', 'An account-based pension turns your super into regular income. Payments from a Hostplus Pension account are generally tax-free from age 60.', 'Learn how a Hostplus Pension account works.', 'Explore a Hostplus Pension account', host + '/members/retirement/retirement-accounts']
    ]
  },
  {
    id: 'insurance', name: 'Your insurance', title: 'What insurance will you need before you retire?',
    intro: 'Review your current cover, what it costs and whether it still suits you.',
    tasks: [
      ['g1', 'Check your current cover', 'Knowing what cover you have can help you decide if it still suits you.', 'Log in to Member Online to view your insurance.', 'Check your cover in Member Online', member],
      ['g2', 'Estimate the cover you need', 'Your insurance needs today might differ from what they were in your 40s and 50s.', 'Use the Hostplus calculator to estimate how much cover you may need and what it could cost.', 'Find the insurance cover and cost calculator', host + '/members/our-products-and-services/insurance/forms-resources'],
      ['g3', 'Check for overlapping insurance', 'If you have insurance in more than one place, check whether the policies cover the same things.', 'If you have cover elsewhere, check whether you can transfer it to Hostplus.', 'Learn about transferring your cover', insurance + '/transfer-your-cover-to-hostplus']
    ]
  }
];
