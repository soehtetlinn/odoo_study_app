
import type { StudyData } from '../types';

export const defaultStudyData: StudyData = {
    'Odoo 18 Features': {
        flashcards: [
            { term: 'Command Bar (Ctrl+K)', definition: 'A new universal search tool in Odoo 18 that allows users to quickly find any record, menu, or action from anywhere in the system.' },
            { term: 'AI-Powered OCR', definition: 'An enhanced feature in Odoo 18 Accounting that uses artificial intelligence to automatically and accurately create vendor bills from scanned PDF invoices.' },
            { term: 'Shop Floor Interface', definition: 'A new, tablet-friendly interface in the Manufacturing app for workers to manage production tasks, track time, and report quality issues directly from the work center.' },
            { term: 'Agile Project Management', definition: 'New features in the Project app, including sprint management, story points, and burndown charts, to support iterative development methodologies.' },
            { term: 'Dynamic Building Blocks', definition: 'A new feature in the Website builder that allows showing personalized content to visitors based on criteria like their location or browsing history.' },
            { term: 'Properties App', definition: 'A new Odoo 18 application for managing real estate sales, rentals, and property management, fully integrated with other Odoo apps.' },
            { term: 'Catalog App', definition: 'A new app designed to manage and share product catalogs with specific customers, allowing them to place orders directly from a personalized, private catalog.'},
            { term: 'Revamped Appointments App', definition: 'The Appointments app in Odoo 18 has been redesigned for better user experience, offering more flexible scheduling options and resource management.'}
        ],
        quiz: [
            { question: 'What is the keyboard shortcut to open the new universal Command Bar in Odoo 18?', options: ['Ctrl+F', 'Ctrl+J', 'Ctrl+K', 'Alt+Tab'], answer: 'Ctrl+K' },
            { question: 'Which new feature in Odoo 18 Manufacturing is designed for workers on the factory floor to interact with production orders?', options: ['Master Production Schedule', 'Gantt View', 'Shop Floor Interface', 'Quality Control Points'], answer: 'Shop Floor Interface' },
            { question: 'A company wants to manage its software development using sprints and story points. Which Odoo 18 app has been enhanced to support this?', options: ['CRM', 'Sales', 'Timesheets', 'Project'], answer: 'Project' },
            { question: 'The process of automatically creating a vendor bill from a PDF is significantly improved in Odoo 18 by using:', options: ['Analytic Accounts', 'AI-Powered OCR', 'Bank Reconciliation', 'Lock Dates'], answer: 'AI-Powered OCR' },
            { question: 'You want to show a special promotion on your website\'s homepage only to visitors from Canada. Which new Odoo 18 feature makes this possible?', options: ['Live Chat', 'SEO Tools', 'Dynamic Building Blocks', 'Payment Acquirers'], answer: 'Dynamic Building Blocks' },
            { question: 'Which new Odoo 18 app is designed for real estate agencies to manage sales and rentals?', options: ['Marketing', 'Field Service', 'Properties', 'Documents'], answer: 'Properties'},
            { question: 'A B2B company wants to provide a special, simplified ordering portal for its key clients with pre-agreed prices. Which new app is best for this?', options: ['eCommerce', 'Sales', 'Catalog', 'Purchase'], answer: 'Catalog'}
        ]
    },
    'Sales & CRM': {
        flashcards: [
            { term: 'Lead', definition: 'An unqualified potential sales contact. The very first stage of the sales process.' },
            { term: 'Opportunity', definition: 'A qualified lead with a potential for a sale, tracked in a CRM pipeline.' },
            { term: 'Pricelist', definition: 'A set of rules to calculate the price of a product for specific customers or segments, supporting discounts, formulas, and date ranges.' },
            { term: 'Invoicing Policy', definition: 'A rule on a product that determines when a customer invoice can be created: either on ordered quantities or on delivered quantities.' },
            { term: 'Sales Team', definition: 'A way to manage and assign salespeople to specific regions, product lines, or customer types, with its own pipeline and targets.' },
            { term: 'Quotation Template', definition: 'A pre-configured set of products and text that can be used to quickly generate new quotations for common sales scenarios.'},
            { term: 'Fiscal Position', definition: 'A set of rules that maps default taxes and accounts to other ones, typically used for handling different customer locations (e.g., domestic vs. international).'}
        ],
        quiz: [
            { question: 'What feature allows you to offer different prices to different customers for the same product?', options: ['Product Variants', 'Sales Teams', 'Pricelists', 'Reordering Rules'], answer: 'Pricelists' },
            { question: 'If a product\'s invoicing policy is set to "Delivered quantities", when can you create a final invoice?', options: ['As soon as the sales order is confirmed', 'Only after the goods have been shipped to the customer', 'At the end of the month', 'Before the sales order is confirmed'], answer: 'Only after the goods have been shipped to the customer' },
            { question: 'Which feature helps you quickly create standardized quotations with pre-defined products?', options: ['Fiscal Position', 'Pricelist', 'Quotation Template', 'Sales Team'], answer: 'Quotation Template' },
            { question: 'In CRM, what is the primary purpose of setting up different "Stages" in a pipeline?', options: ['To assign different salespeople', 'To track the progress of an opportunity from creation to won/lost', 'To set the currency of the deal', 'To link the opportunity to a marketing campaign'], answer: 'To track the progress of an opportunity from creation to won/lost'},
            { question: 'A customer in California needs to be charged a different sales tax than a customer in New York. Which feature automates this?', options: ['Pricelists', 'Sales Teams', 'Analytic Accounts', 'Fiscal Positions'], answer: 'Fiscal Positions'},
            { question: 'You sell a product that has a recurring subscription fee. Which Odoo app is essential for managing this?', options: ['CRM', 'Sales', 'Subscriptions', 'Accounting'], answer: 'Subscriptions'}
        ]
    },
    'Inventory': {
        flashcards: [
            { term: 'Reordering Rule', definition: 'An automated rule to trigger a purchase or manufacturing order when stock falls below a set minimum quantity.' },
            { term: 'Product Type', definition: 'Defines how a product is managed. Can be Storable (stock tracked), Consumable (no stock tracked), or Service.' },
            { term: 'Route', definition: 'A set of push and pull rules that defines the path a product takes through the warehouse or supply chain (e.g., Buy, MTO, Dropship).' },
            { term: 'Putaway Rule', definition: 'A rule that tells Odoo where to store incoming products within the warehouse based on the product or category.' },
            { term: 'Traceability', definition: 'The ability to track products through the supply chain using Lots or unique Serial Numbers.'},
            { term: 'Landed Costs', definition: 'Additional costs associated with a shipment (e.g., freight, insurance, customs duties) that can be split and added to the value of the received products.'}
        ],
        quiz: [
            { question: 'Which product type would you use for an item where you do not need to manage stock levels, like office supplies?', options: ['Storable Product', 'Service Product', 'Consumable Product', 'Product Variant'], answer: 'Consumable Product' },
            { question: 'What is the primary purpose of configuring "Routes" on a product or product category?', options: ['To set the sales price', 'To automate inventory moves like Buy, Manufacture, or MTO', 'To track employee work hours', 'To manage accounting journals'], answer: 'To automate inventory moves like Buy, Manufacture, or MTO' },
            { question: 'You receive a shipment of laptops and need to track each one individually. Which traceability setting should you use?', options: ['By Lots', 'By Unique Serial Number', 'No Tracking', 'By Package'], answer: 'By Unique Serial Number'},
            { question: 'A company wants to automatically store all "Large" products in a specific "Bulk" location upon receipt. What should they configure?', options: ['A Reordering Rule', 'A Route', 'A Putaway Rule', 'A Pricelist'], answer: 'A Putaway Rule'},
            { question: 'To add shipping fees to the cost of your products in inventory, which feature should you use?', options: ['Vendor Bills', 'Landed Costs', 'Credit Notes', 'Analytic Accounting'], answer: 'Landed Costs'}
        ]
    },
    'Purchase': {
         flashcards: [
            { term: 'Request for Quotation (RFQ)', definition: 'A document sent to a vendor to request pricing. It can be converted into a Purchase Order.' },
            { term: 'Vendor Bill', definition: 'The document received from a supplier requesting payment for goods or services. It is used to generate a payment.' },
            { term: 'Purchase Agreement', definition: 'A long-term agreement with a vendor for the supply of products on specific terms, used to generate RFQs.'},
            { term: 'Control Policy', definition: 'A setting on a product that determines whether vendor bills can be paid based on ordered quantities or received quantities.'}
        ],
        quiz: [
            { question: 'In the standard Odoo purchase workflow, what does a confirmed Request for Quotation (RFQ) become?', options: ['Vendor Bill', 'Purchase Order', 'Invoice', 'Sales Order'], answer: 'Purchase Order' },
            { question: 'How can you ensure that the price for a specific product from a particular vendor is automatically filled in a Purchase Order?', options: ['Using a Reordering Rule', 'Configuring a Vendor Pricelist', 'Setting the product type to "Service"', 'Using a Sales Team'], answer: 'Configuring a Vendor Pricelist'},
            { question: 'A company negotiates a one-year contract with a supplier for discounted rates on specific items. What feature can be used to manage this?', options: ['Pricelists', 'Purchase Agreements', 'Reordering Rules', 'Vendor Bills'], answer: 'Purchase Agreements'},
            { question: 'You want to prevent the accounting department from paying for goods that have not yet arrived at the warehouse. What should you configure?', options: ['Set the product Control Policy to "On Received Quantities"', 'Use a Purchase Agreement', 'Block the vendor', 'Set an approver on the Purchase Order'], answer: 'Set the product Control Policy to "On Received Quantities"'}
        ]
    },
    'Accounting': {
        flashcards: [
            { term: 'Chart of Accounts', definition: 'A complete listing of every account in the general ledger (e.g., assets, liabilities, income, expense).' },
            { term: 'Journal', definition: 'A record used to group similar accounting entries. Examples: Customer Invoices, Vendor Bills, Bank.' },
            { term: 'Bank Reconciliation', definition: 'The process of matching transactions from a bank statement with transactions in Odoo to ensure they match.' },
            { term: 'Analytic Account', definition: 'An account used for cost accounting and tracking costs and revenues by project, department, or contract.'},
            { term: 'Asset', definition: 'A long-term purchase (e.g., a car, computer) whose cost is depreciated over its lifespan rather than being expensed immediately.'},
            { term: 'Accrual Basis Accounting', definition: 'An accounting method where revenues and expenses are recognized when they are earned or incurred, not when cash is exchanged.'}
        ],
        quiz: [
            { question: 'If you need to apply a different tax for a customer located in another country, what is the best feature to use?', options: ['A Pricelist', 'A Fiscal Position', 'A Journal Entry', 'A Sales Team'], answer: 'A Fiscal Position' },
            { question: 'The process of matching bank statement lines with payment records in Odoo is called:', options: ['Invoicing', 'Journaling', 'Bank Reconciliation', 'Asset Management'], answer: 'Bank Reconciliation' },
            { question: 'A company buys a new server for $5,000 and wants to expense its cost over 5 years. What should they create in Odoo?', options: ['A Vendor Bill', 'An Asset', 'A Credit Note', 'A Budget'], answer: 'An Asset'},
            { question: 'To track the profitability of a specific construction project, where should all related revenues and costs be posted?', options: ['The project\'s general ledger account', 'A specific Journal', 'An Analytic Account', 'A Budgetary Position'], answer: 'An Analytic Account'}
        ]
    },
     'Manufacturing': {
        flashcards: [
            { term: 'Bill of Materials (BoM)', definition: 'A document that specifies the components, quantities, and sometimes operations required to manufacture a product.' },
            { term: 'Work Center', definition: 'A specific production unit or location where manufacturing operations are performed.' },
            { term: 'Routing', definition: 'The sequence of operations required to produce a product, specifying which work center is used for each step.'},
            { term: 'By-product', definition: 'A secondary product that is produced during the manufacturing process of a primary product.'},
            { term: 'Master Production Schedule (MPS)', definition: 'A high-level production planning tool used to forecast demand and plan manufacturing based on that forecast.'}
        ],
        quiz: [
            { question: 'What defines the raw materials needed to create a finished product?', options: ['Routing', 'Work Center', 'Bill of Materials (BoM)', 'Manufacturing Order'], answer: 'Bill of Materials (BoM)' },
            { question: 'A "Routing" specifies...', options: ['Which components to use.', 'The sequence of production operations and where they happen.', 'The final cost of the product.', 'The customer who ordered the product.'], answer: 'The sequence of production operations and where they happen.' },
            { question: 'When producing wood furniture, sawdust is also created, which can be sold. In the BoM, sawdust should be configured as a:', options: ['Component', 'Consumable', 'By-product', 'Subassembly'], answer: 'By-product'},
            { question: 'A company plans its production for the next six months based on sales forecasts. Which tool is best suited for this?', options: ['Manufacturing Orders', 'Work Orders', 'Master Production Schedule (MPS)', 'Reordering Rules'], answer: 'Master Production Schedule (MPS)'}
        ]
    },
    'Website': {
        flashcards: [
            { term: 'Building Block', definition: 'Pre-designed, drag-and-drop elements used to design and customize pages in the Odoo Website builder.' },
            { term: 'eCommerce Categories', definition: 'Public-facing categories used to organize products for sale on the website, which can be different from internal categories.' },
            { term: 'Upselling & Cross-selling', definition: 'Techniques in eCommerce to encourage customers to buy a more expensive version of a product (upsell) or add complementary items (cross-sell).'},
            { term: 'Payment Acquirer', definition: 'A third-party service (like PayPal, Stripe) configured in Odoo to process online credit card payments.'}
        ],
        quiz: [
            { question: 'To add a pre-formatted section like a "Cover" image or a "Features" grid to your website page, you would use a:', options: ['Theme', 'Building Block', 'Custom Script', 'Pricelist'], answer: 'Building Block'},
            { question: 'How can you talk to website visitors in real-time to answer their questions?', options: ['By creating a blog post', 'By installing the Live Chat app', 'By using the Contacts app', 'By sending a mass email'], answer: 'By installing the Live Chat app'},
            { question: 'On the shopping cart page, you want to suggest that customers also buy a compatible accessory. This is an example of:', options: ['Upselling', 'Alternative Products', 'Cross-selling', 'Pricelists'], answer: 'Cross-selling'},
            { question: 'To allow customers to pay with a credit card on your Odoo website, you must configure a:', options: ['Bank Account', 'Journal', 'Payment Acquirer', 'Sales Team'], answer: 'Payment Acquirer'}
        ]
    },
    'Human Resources': {
        flashcards: [
            { term: 'Employee Contract', definition: 'A record containing details about an employee\'s job, working schedule, and salary structure.' },
            { term: 'Leave Type', definition: 'A category for time off requests, such as "Paid Time Off", "Sick Time", or "Unpaid Leave".' },
            { term: 'Appraisal', definition: 'A formal process for evaluating an employee\'s performance over a specific period.'},
            { term: 'Salary Structure', definition: 'A set of rules (e.g., for basic salary, allowances, deductions) used to compute an employee\'s monthly payslip.'}
        ],
        quiz: [
            { question: 'Where in Odoo would you define an employee\'s salary and working hours?', options: ['Employee Profile', 'Department', 'Employee Contract', 'Job Position'], answer: 'Employee Contract' },
            { question: 'An employee wants to request a day off for a vacation. They should submit their request under the correct:', options: ['Appraisal', 'Timesheet', 'Leave Type', 'Contract'], answer: 'Leave Type' },
            { question: 'The calculation for an employee\'s net pay is defined by rules in their:', options: ['Job Position', 'Department', 'Salary Structure', 'Attendance Record'], answer: 'Salary Structure'},
            { question: 'Which app is used to track the hours an employee works on different projects or tasks?', options: ['Payroll', 'Attendances', 'Timesheets', 'Appraisals'], answer: 'Timesheets'}
        ]
    },
     'Project': {
        flashcards: [
            { term: 'Project', definition: 'A collection of tasks to achieve a particular aim.' },
            { term: 'Task', definition: 'A single unit of work to be completed within a project.' },
            { term: 'Sub-task', definition: 'A smaller, manageable part of a larger task, allowing for more detailed progress tracking.'},
            { term: 'Billable Type', definition: 'A setting on a product that determines how time spent on project tasks is invoiced: at a fixed price, based on timesheets, or not billable.'}
        ],
        quiz: [
            { question: 'A customer signs a sales order for a "Consulting Pack". To track the work for this service, you should create a:', options: ['Purchase Order', 'Manufacturing Order', 'Project', 'Expense Report'], answer: 'Project' },
            { question: 'In a project, what is the best way to visualize task dependencies and project timelines?', options: ['Kanban View', 'List View', 'Gantt View', 'Calendar View'], answer: 'Gantt View' },
            { question: 'You sell a service where the customer pays for the exact number of hours your consultants work. How should this product be configured to be sold?', options: ['Invoicing Policy: Delivered Quantities', 'Create a subscription product', 'Billable Type: Based on Timesheets', 'Product Type: Consumable'], answer: 'Billable Type: Based on Timesheets'},
            { question: 'To break down a large, complex task into smaller, actionable steps within the same task, you should use:', options: ['Milestones', 'Tags', 'Dependencies', 'Sub-tasks'], answer: 'Sub-tasks'}
        ]
    }
};
