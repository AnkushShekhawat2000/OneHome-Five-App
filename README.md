# OneHome

OneHome ek unified business operations dashboard hai jo projects, clients, finance, hiring aur sales ko ek shared workspace mein manage karta hai. Is app ka aim daily attention items aur client-level information ko ek single, consistent interface mein dikhana hai.

## Links

- **Live Application:** [https://heartfelt-salmiakki-1ea98b.netlify.app/](https://heartfelt-salmiakki-1ea98b.netlify.app/)
- **GitHub Repository:** [https://github.com/AnkushShekhawat2000/OneHome-Five-App](https://github.com/AnkushShekhawat2000/OneHome-Five-App)

Built with **React 19**, **Vite 8**, aur **React Router 7**.

## Features

### Home Dashboard
- Waiting on us aur waiting on client action items
- Module-wise filtering aur search
- Overdue aur completed action tracking
- Custom action items create karna
- Upcoming client calls aur 360-degree client brief access

### Projects
- Project creation aur search
- Project status: In Progress, Review, Completed
- Tasks add karna aur assignee assign karna
- Task status update aur automatic project progress
- Project completion percentage aur task count

### Clients
- Client directory with status filters
- Add client workflow
- Project aur outstanding invoice counts
- Unified Client 360 view
- Client-specific communication history

### Finance
- Invoice creation aur search
- Paid, Pending aur Overdue invoice tabs
- Mark-paid workflow
- Collected, pending aur overdue totals
- Client outstanding amount updates

### Hiring
- Open role overview
- Candidate pipeline
- Candidate stage updates
- Candidate search aur stage filters
- Add candidate workflow

### Sales
- Sales pipeline overview
- Lead, Qualified, Proposal, Negotiation, Won aur Lost stages
- Add deal workflow
- Pipeline, won revenue aur open opportunity summaries
- Search aur stage filtering

## State and Data Flow

Application ka shared state [WorkspaceContext.jsx](src/context/WorkspaceContext.jsx) mein manage hota hai.

`WorkspaceProvider` following data ko application-wide share karta hai:

- Projects and tasks
- Clients
- Invoices
- Candidates
- Deals
- Dashboard actions
- Client messages

Data browser ke `localStorage` mein persist hota hai under the key:

```text
onehome-workspace-state
```

Navigation ke beech state preserve rahta hai aur page refresh ke baad bhi data available rehta hai.

## Application Routes

| Route | Page |
|---|---|
| `/` | Home dashboard |
| `/projects` | Projects |
| `/clients` | Clients |
| `/clients/:id` | Client 360 detail view |
| `/finance` | Finance |
| `/hiring` | Hiring |
| `/sales` | Sales |

Unknown routes `/` par redirect ho jaate hain.

## Tech Stack

- React 19
- Vite 8
- React Router 7
- React Context API
- Browser Local Storage
- Vanilla CSS
- Oxlint

## Getting Started

### Requirements

- Node.js 20 or newer
- npm 10 or newer

### Install dependencies

```bash
npm install
```

### Start development server

```bash
npm run dev
```

Default Vite URL:

```text
http://localhost:5173
```

### Production build

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

### Run lint

```bash
npm run lint
```

## Project Structure

```text
src/
├── components/
│   ├── Layout.jsx
│   └── ui.jsx
├── context/
│   └── WorkspaceContext.jsx
├── pages/
│   ├── Home.jsx
│   ├── Projects.jsx
│   ├── Clients.jsx
│   ├── ClientDetails.jsx
│   ├── Finance.jsx
│   ├── Hiring.jsx
│   └── Sales.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## Cross-Module Synchronization

### Project updates
- Task completion project progress update karta hai.
- Task status se project status calculate hota hai.
- Matching project task Home action ko completed mark kar sakta hai.

### Finance updates
- Invoice paid hone par finance totals update honge.
- Matching invoice action Home se complete ho sakta hai.
- Client 360 aur clients module outstanding invoice amount use karte hain.

### Client 360 view
Client detail page route ID ke through correct client select karta hai aur filtered live data dikhata hai:

- Associated projects
- Outstanding and paid invoices
- Related candidates
- Related deals
- Communication history

## Reset Demo Data

Demo data ko initial state par reset karne ke liye browser console mein run karein:

```js
localStorage.removeItem('onehome-workspace-state');
location.reload();
```

## Development Notes

- Current implementation demo/local workflow ke liye React Context aur Local Storage use karti hai.
- Backend APIs, authentication aur database persistence included nahi hain.
- Production use ke liye state ko API-backed persistent storage se replace kiya ja sakta hai.
