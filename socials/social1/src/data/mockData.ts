export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  stockCount: number;
  price: number;
  inStock: boolean;
}

export interface SubCategory {
  name: string;
  items: string[];
}

export interface Category {
  name: string;
  subcategories?: SubCategory[];
}

export const megaMenuCategories: Category[] = [
{
  name: 'Accounts',
  subcategories: [
  {
    name: 'Social Media',
    items: ['Instagram', 'Twitter/X', 'TikTok', 'Facebook']
  },
  { name: 'Streaming', items: ['Netflix', 'Spotify', 'Disney+', 'Hulu'] },
  { name: 'Gaming', items: ['Steam', 'Epic Games', 'PlayStation', 'Xbox'] }]

},
{
  name: 'Software Licenses',
  subcategories: [
  {
    name: 'Productivity',
    items: ['Microsoft Office', 'Adobe CC', 'Notion Plus']
  },
  {
    name: 'Development',
    items: ['JetBrains', 'GitHub Copilot', 'AWS Credits']
  }]

},
{
  name: 'Gift Cards',
  subcategories: [
  { name: 'Retail', items: ['Amazon', 'Apple', 'Google Play'] },
  { name: 'Crypto', items: ['Binance', 'Coinbase', 'Kraken'] }]

},
{ name: 'Digital Services' },
{ name: 'VPN & Security' },
{ name: 'Cloud Storage' }];


export const flatCategoryLinks = [
'Accounts',
'Software',
'Gift Cards',
'Game Keys',
'Subscriptions',
'VPN & Security',
'Tutorials',
'Services'];


export const mockProductsAccounts: Product[] = [
{
  id: 'acc-1',
  name: 'Aged Twitter/X Account (2015)',
  description:
  'High quality aged account, phone verified, original email included.',
  category: 'Accounts',
  stockCount: 14,
  price: 12.5,
  inStock: true
},
{
  id: 'acc-2',
  name: 'Instagram 10k+ Followers',
  description: 'Organic growth, niche: luxury/lifestyle. Full access.',
  category: 'Accounts',
  stockCount: 2,
  price: 85.0,
  inStock: true
},
{
  id: 'acc-3',
  name: 'Netflix Premium (1 Month)',
  description: 'Shared screen, 4K UHD, instant delivery.',
  category: 'Accounts',
  stockCount: 0,
  price: 3.5,
  inStock: false
},
{
  id: 'acc-4',
  name: 'Spotify Premium Upgrade',
  description: 'Upgrade your own account to premium for 12 months.',
  category: 'Accounts',
  stockCount: 105,
  price: 18.99,
  inStock: true
},
{
  id: 'acc-5',
  name: 'Steam Account - CS:GO Prime',
  description: 'Fresh account with CS:GO Prime status enabled.',
  category: 'Accounts',
  stockCount: 42,
  price: 14.0,
  inStock: true
}];


export const mockProductsSoftware: Product[] = [
{
  id: 'soft-1',
  name: 'Windows 11 Pro OEM Key',
  description: 'Lifetime activation key for 1 PC. Instant delivery.',
  category: 'Software Licenses',
  stockCount: 890,
  price: 4.99,
  inStock: true
},
{
  id: 'soft-2',
  name: 'Adobe Creative Cloud (1 Year)',
  description: 'Full suite access, private account, warranty included.',
  category: 'Software Licenses',
  stockCount: 5,
  price: 120.0,
  inStock: true
},
{
  id: 'soft-3',
  name: 'JetBrains All Products Pack',
  description: '1 Year educational license, works globally.',
  category: 'Software Licenses',
  stockCount: 0,
  price: 15.0,
  inStock: false
},
{
  id: 'soft-4',
  name: 'Microsoft Office 2021 Pro Plus',
  description: 'Bind to your Microsoft account. Lifetime.',
  category: 'Software Licenses',
  stockCount: 34,
  price: 12.5,
  inStock: true
}];