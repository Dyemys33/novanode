
export const CONFIG = {
  HOSTING_API_KEY: 'rnd_VnzKNN1EKKMlb0AnTkmbAPXFiu1M',
  SUPPORT_API_KEY: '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',
  PAYMENT_API_KEY: '$aact_prod_000MzkwODA2MWY2OGM3MWRlMDU2NWM3MzJlNzZmNGZhZGY6OjkxMGU3MGI5LTY5ZGUtNDdiOS1iOTkyLTNhZmMzODgyOWEzYjo6JGFhY2hfMmI5M2YzNDAtZjdjYS00ZWFjLTkxMDQtYjkzMDk2MDQzYTUx',
  PLANS: [
    {
      id: 'tester',
      name: 'Tester Node',
      price: 0,
      duration: '1 Hour',
      specs: {
        cpu: '0.5 vCPU',
        ram: '512MB RAM',
        disk: '1GB NVMe',
      },
      features: ['Discord.js / Eris', 'Standard Support', 'No Backups'],
      color: 'bg-zinc-100',
    },
    {
      id: 'init',
      name: 'Starter Node',
      price: 5,
      duration: 'Monthly',
      specs: {
        cpu: '1 vCPU',
        ram: '1GB RAM',
        disk: '5GB NVMe',
      },
      features: ['24/7 Uptime', 'Auto Restart', 'Standard Support', '1 Backup'],
      color: 'bg-green-50',
    },
    {
      id: 'pro',
      name: 'Pro Node',
      price: 25,
      duration: 'Monthly',
      specs: {
        cpu: '2 vCPU',
        ram: '4GB RAM',
        disk: '20GB NVMe',
      },
      features: ['Priority Support', 'Daily Backups', 'DDoS Protection', 'API Access'],
      color: 'bg-green-100',
    },
    {
      id: 'elite',
      name: 'Elite Node',
      price: 50,
      duration: 'Monthly',
      specs: {
        cpu: '4 vCPU',
        ram: '8GB RAM',
        disk: '50GB NVMe',
      },
      features: ['Ultra-Low Latency', 'Dedicated IP', '24/7 Priority Support', 'Unlimited Backups'],
      color: 'bg-green-200',
    },
    {
      id: 'behemoth',
      name: 'Behemoth Node',
      price: 100,
      duration: 'Monthly',
      specs: {
        cpu: '8 vCPU',
        ram: '16GB RAM',
        disk: '100GB NVMe',
      },
      features: ['Enterprise Support', 'Managed Backups', 'Custom Domain', 'Global Edge CDN'],
      color: 'bg-green-300',
    },
  ]
};
