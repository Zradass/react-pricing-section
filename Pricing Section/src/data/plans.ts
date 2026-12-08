export type BillingCycle = 'monthly' | 'yearly';


export type ArrayButtonsType = {
    text: string,
    label: string,
    id: BillingCycle;
}

export type CardItemType = {
    id: string,
   title: string,
    price: {monthly: number | string; yearly: number | string},
    description: string,
    features: Array<string | number>,
}

export const ArrayButtons: ArrayButtonsType[] = [
    { text: 'Monthly', label: '', id: 'monthly' },
    { text: 'Yearly', label: 'save 35%', id: 'yearly' },
];

export const defaultPlans: CardItemType[] = [
    {
        id: 'individuals',
        title: 'Individuals',
        price: { monthly: 'Free', yearly: 'Free' },
        description: 'For your hobby projects',
        features: [
            'Free email alerts',
            '3-minute checks',
            'Automatic data enrichment',
            '10 monitors',
            'Up to 3 seats',
        ],
    },
    {
        id: 'teams',
        title: 'Teams',
        price: { monthly: 90, yearly: 59 },
        description: 'Great for small businesses',
        features: [
            'Unlimited phone calls',
            '30 second checks',
            'Single-user account',
            '20 monitors',
            'Up to 6 seats',
        ]},
    {
        id: 'organizations',
        title: 'Organizations',
        price: { monthly: 120, yearly: 78 },
        description: 'Great for large businesses',
        features: [
            'Unlimited phone calls',
            '15 second checks',
            'Single-user account',
            '50 monitors',
            'Up to 10 seats',
        ],
    },
    {
        id: 'enterprise',
        title: 'Enterprise',
        price: { monthly: 'Custom', yearly: 'Custom' },
        description: 'For multiple teams',
        features: [
            'Everything in Organizations',
            'Up to 5 team members',
            '100 monitors',
            '15 status pages',
            '200+ integrations',
        ],}
];