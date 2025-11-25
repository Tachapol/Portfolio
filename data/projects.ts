export interface Project {
  title: string;
  description: string;
  technologies: string[];
  icon: string;
  github?: string;
  demo?: string;
}

export const projectsData: Project[] = [
  {
    title: 'Real-Time Data Pipeline',
    description: 'Built a scalable ETL pipeline using Apache Airflow and Spark to process 10M+ records daily. Implemented data quality checks and automated monitoring.',
    technologies: ['Python', 'Apache Airflow', 'Spark', 'PostgreSQL', 'Docker'],
    icon: '⚡',
    github: 'https://github.com/yourusername/realtime-pipeline',
  },
  {
    title: 'Sales Analytics Dashboard',
    description: 'Created an interactive Tableau dashboard analyzing sales trends, customer behavior, and revenue forecasting with 95% accuracy.',
    technologies: ['Tableau', 'SQL', 'Python', 'Pandas'],
    icon: '📊',
    demo: 'https://public.tableau.com/app/profile/yourusername',
  },
  {
    title: 'Customer Segmentation Analysis',
    description: 'Performed RFM analysis and clustering to segment 100K+ customers, improving targeted marketing ROI by 30%.',
    technologies: ['Python', 'Scikit-learn', 'PostgreSQL', 'Power BI'],
    icon: '🎯',
    github: 'https://github.com/yourusername/customer-segmentation',
  },
  {
    title: 'Data Warehouse Automation',
    description: 'Designed and implemented a modern data warehouse using DBT, reducing data transformation time by 60%.',
    technologies: ['DBT', 'Snowflake', 'SQL', 'Airflow'],
    icon: '🏗️',
    github: 'https://github.com/yourusername/dw-automation',
  },
  {
    title: 'Web Scraping & Analytics',
    description: 'Developed a web scraping system to collect and analyze market data from 50+ sources daily, providing competitive insights.',
    technologies: ['Python', 'Scrapy', 'MongoDB', 'AWS Lambda'],
    icon: '🕷️',
    github: 'https://github.com/yourusername/web-scraper',
  },
  {
    title: 'Predictive Maintenance Model',
    description: 'Built ML model to predict equipment failures with 85% accuracy, reducing downtime costs by $500K annually.',
    technologies: ['Python', 'TensorFlow', 'SQL', 'Azure ML'],
    icon: '🔧',
    github: 'https://github.com/yourusername/predictive-maintenance',
  },
  {
    title: 'Amazon Market Basket Analysis',
    description: 'Analyzed 500K+ transactions using association rules mining (Apriori algorithm) to identify product purchase patterns and optimize cross-selling strategies, increasing revenue by 25%.',
    technologies: ['Python', 'Pandas', 'MLxtend', 'SQL', 'Tableau'],
    icon: '🛒',
    github: 'https://github.com/Tachapol/Amazon-Market-Basket-Analysis',
    demo: 'https://public.tableau.com/app/profile/yourusername/market-basket',
  },
];
