// EDIT THIS FILE, then run: node build.mjs   Empty strings show a "to be added" placeholder.
export const site = {
  phone: '',            // display and call, e.g. '+91 98XXXXXXXX'
  whatsapp: '',         // digits only with country code, e.g. '9198XXXXXXXX'
  email: '', address: '', rera: '', arn: '', sebi: '',
  youtube: '', instagram: '', linkedin: '',
  founder: '', founderBio: '',
};
// sample:true prints a "Sample" tag. Remove it once the listing is real.
// price in lakh: 100 = 1 crore. type: Residential | Commercial | Plots
const P = (id, name, builder, type, city, area, config, price, status) =>
  ({ id, name, builder, type, city, area, config, price, status, rera: '', sample: true });
export const projects = [
  P('a', 'Sample Residences A', 'Builder One', 'Residential', 'Noida', 'Sector name', '3 & 4 BHK', 185, 'Under construction'),
  P('b', 'Sample Heights B', 'Builder Two', 'Residential', 'Greater Noida', 'Sector name', '2 & 3 BHK', 92, 'Ready to move'),
  P('c', 'Sample Business Park C', 'Builder Three', 'Commercial', 'Noida', 'Sector name', 'Office and retail', 340, 'Under construction'),
  P('d', 'Sample Towers D', 'Builder One', 'Residential', 'Gurugram', 'Sector name', '4 BHK', 560, 'New launch'),
  P('e', 'Sample Plots E', 'Builder Two', 'Plots', 'Yamuna Expressway', 'Sector name', '120 to 300 sq yd', 78, 'Ready to move'),
  P('f', 'Sample Enclave F', 'Builder Three', 'Residential', 'Greater Noida', 'Sector name', '3 BHK', 135, 'Pre-launch'),
  P('g', 'Sample Skyline G', 'Builder One', 'Residential', 'Noida', 'Sector name', '3 & 4 BHK', 0, 'Pre-launch'),
  P('h', 'Sample High Street H', 'Builder Two', 'Commercial', 'Gurugram', 'Sector name', 'Retail', 210, 'New launch'),
];
export const cities = ['Noida', 'Greater Noida', 'Yamuna Expressway', 'Gurugram'];
export const builders = ['Builder One', 'Builder Two', 'Builder Three'];
export const articles = [
  { id: 'carpet-area', tag: 'Buying', title: 'Carpet, built-up and super built-up area: what you actually pay for', body: [
    'Carpet area is the usable floor area inside your apartment. RERA requires developers to state it, so it is the fairest figure for comparing two homes.',
    'Built-up area adds the thickness of the walls and, usually, the balcony. Super built-up area also adds your share of lobbies, lifts and other common spaces.',
    'Before comparing prices, convert every quote to a rate per square foot of carpet area. Two flats sold at the same super built-up size can offer very different living space.'] },
  { id: 'rera-check', tag: 'Legal', title: 'How to check a project on your state RERA portal', body: [
    'Ask for the project registration number and look it up yourself on the state RERA website. Do not rely on a screenshot or a brochure.',
    'Check the promoter name, the approved plans, the declared completion date and the quarterly progress updates. Confirm the tower you are buying in is covered by that registration.',
    'Read the complaints and orders listed against the promoter, and ask a property lawyer to review title and the agreement before you pay.'] },
  { id: 'emi-or-sip', tag: 'Wealth', title: 'Prepay the home loan or keep investing? The questions to ask first', body: [
    'Prepaying a loan gives a known saving: the interest you no longer pay. Market-linked investments carry risk, and their returns are not assured.',
    'Start with your emergency fund, your insurance cover and how secure your income is. Then look at the loan rate, remaining tenure and how long you can leave money invested.',
    'The right balance depends on your circumstances. Speak with a qualified, registered professional before acting.'] },
];
