export const users = [
  { id: 'u1', name: 'Alex Chen',      avatar: 'AC', email: 'alex@devtrack.io',   role: 'Frontend Dev'   },
  { id: 'u2', name: 'Sarah Miller',   avatar: 'SM', email: 'sarah@devtrack.io',  role: 'Backend Dev'    },
  { id: 'u3', name: 'Jordan Park',    avatar: 'JP', email: 'jordan@devtrack.io', role: 'Full Stack Dev'  },
  { id: 'u4', name: 'Morgan Davis',   avatar: 'MD', email: 'morgan@devtrack.io', role: 'DevOps Engineer' },
  { id: 'u5', name: 'Riley Thompson', avatar: 'RT', email: 'riley@devtrack.io',  role: 'QA Engineer'    },
]

export const currentUser = users[0]

export const tickets = [
  {
    id: 'TKT-001',
    title: 'Fix authentication token refresh race condition',
    description:
      'The JWT token refresh mechanism has a race condition when multiple requests are made simultaneously. When 3+ concurrent API calls happen, the refresh token gets invalidated before all requests complete, causing sporadic 401 errors for authenticated users.',
    status: 'In Progress',
    priority: 'High',
    assignee: users[1],
    createdBy: users[0],
    createdAt: '2024-01-15T09:30:00Z',
    updatedAt: '2024-01-16T14:20:00Z',
    tags: ['auth', 'bug', 'security'],
    comments: [
      {
        id: 'c1',
        author: users[2],
        text: 'I can reproduce this consistently when making 3+ concurrent API calls. The refresh token gets invalidated before all requests complete.',
        createdAt: '2024-01-15T11:00:00Z',
      },
      {
        id: 'c2',
        author: users[1],
        text: 'Working on a solution using a promise queue. Should have a fix ready by tomorrow. Will also add integration tests to prevent regression.',
        createdAt: '2024-01-16T09:00:00Z',
      },
    ],
    history: [
      { action: 'Status changed to In Progress', user: users[1], date: '2024-01-16T09:00:00Z' },
      { action: 'Assigned to Sarah Miller',       user: users[0], date: '2024-01-15T09:30:00Z' },
      { action: 'Ticket created',                 user: users[0], date: '2024-01-15T09:30:00Z' },
    ],
  },
  {
    id: 'TKT-002',
    title: 'Implement dark mode for the dashboard',
    description:
      'Users have requested a dark mode option for the dashboard to reduce eye strain during extended use sessions. The implementation should respect the OS-level preference via prefers-color-scheme and also provide a manual toggle in user settings.',
    status: 'Open',
    priority: 'Medium',
    assignee: users[0],
    createdBy: users[2],
    createdAt: '2024-01-14T10:00:00Z',
    updatedAt: '2024-01-14T10:00:00Z',
    tags: ['ui', 'feature', 'accessibility'],
    comments: [
      {
        id: 'c3',
        author: users[0],
        text: 'Planning to use CSS custom properties for theming. Will create a ThemeContext to manage the state globally.',
        createdAt: '2024-01-14T12:30:00Z',
      },
    ],
    history: [
      { action: 'Ticket created', user: users[2], date: '2024-01-14T10:00:00Z' },
    ],
  },
  {
    id: 'TKT-003',
    title: 'Database query optimization for reports page',
    description:
      'The reports page is loading slowly (8-12 seconds) due to unoptimized database queries. N+1 queries detected in the ticket summary aggregation. Need to add proper indexes and rewrite with JOIN statements or aggregation pipeline.',
    status: 'Open',
    priority: 'Critical',
    assignee: users[1],
    createdBy: users[3],
    createdAt: '2024-01-13T08:00:00Z',
    updatedAt: '2024-01-15T16:00:00Z',
    tags: ['performance', 'database', 'backend'],
    comments: [
      {
        id: 'c4',
        author: users[1],
        text: 'Identified 23 N+1 query instances on the reports endpoint. Adding EXPLAIN ANALYZE output to this ticket shortly.',
        createdAt: '2024-01-13T14:00:00Z',
      },
      {
        id: 'c5',
        author: users[3],
        text: 'Production impact is high — users are abandoning the reports page. This needs to be treated as P0.',
        createdAt: '2024-01-15T16:00:00Z',
      },
    ],
    history: [
      { action: 'Priority escalated to Critical', user: users[3], date: '2024-01-15T16:00:00Z' },
      { action: 'Assigned to Sarah Miller',        user: users[3], date: '2024-01-13T08:00:00Z' },
      { action: 'Ticket created',                  user: users[3], date: '2024-01-13T08:00:00Z' },
    ],
  },
  {
    id: 'TKT-004',
    title: 'Add CSV export functionality to ticket list',
    description:
      'Product team needs the ability to export ticket data to CSV for reporting and analytics in external tools. Export should include all visible columns and respect active filters.',
    status: 'Closed',
    priority: 'Low',
    assignee: users[2],
    createdBy: users[0],
    createdAt: '2024-01-10T11:00:00Z',
    updatedAt: '2024-01-12T17:00:00Z',
    tags: ['feature', 'export', 'product'],
    comments: [
      {
        id: 'c6',
        author: users[2],
        text: 'Implemented using the FileSaver.js library. CSV respects active filters and includes all table columns. PR #342 merged.',
        createdAt: '2024-01-12T17:00:00Z',
      },
    ],
    history: [
      { action: 'Status changed to Closed',     user: users[2], date: '2024-01-12T17:00:00Z' },
      { action: 'Status changed to In Progress', user: users[2], date: '2024-01-11T09:00:00Z' },
      { action: 'Ticket created',                user: users[0], date: '2024-01-10T11:00:00Z' },
    ],
  },
  {
    id: 'TKT-005',
    title: 'CI/CD pipeline failing on integration test stage',
    description:
      'The GitHub Actions workflow is consistently failing at the integration test step with a timeout error. Tests pass locally but fail in CI after approximately 4 minutes. Suspected to be related to the test database not being seeded properly in the CI environment.',
    status: 'Blocked',
    priority: 'High',
    assignee: users[3],
    createdBy: users[4],
    createdAt: '2024-01-16T08:00:00Z',
    updatedAt: '2024-01-16T15:00:00Z',
    tags: ['devops', 'ci-cd', 'infrastructure'],
    comments: [
      {
        id: 'c7',
        author: users[3],
        text: 'Blocked on getting access to the CI environment variables. Waiting on DevOps lead to share the secrets.',
        createdAt: '2024-01-16T10:00:00Z',
      },
    ],
    history: [
      { action: 'Status changed to Blocked',    user: users[3], date: '2024-01-16T10:00:00Z' },
      { action: 'Assigned to Morgan Davis',      user: users[4], date: '2024-01-16T08:00:00Z' },
      { action: 'Ticket created',                user: users[4], date: '2024-01-16T08:00:00Z' },
    ],
  },
  {
    id: 'TKT-006',
    title: 'Mobile responsiveness issues on ticket detail page',
    description:
      'The ticket detail page layout breaks on screens smaller than 768px. The two-column layout overflows horizontally and the comment section is partially hidden. Need to implement a single-column layout for mobile with collapsible metadata sidebar.',
    status: 'In Progress',
    priority: 'Medium',
    assignee: users[0],
    createdBy: users[4],
    createdAt: '2024-01-14T13:00:00Z',
    updatedAt: '2024-01-16T11:00:00Z',
    tags: ['ui', 'mobile', 'responsive', 'bug'],
    comments: [],
    history: [
      { action: 'Status changed to In Progress', user: users[0], date: '2024-01-16T11:00:00Z' },
      { action: 'Ticket created',                user: users[4], date: '2024-01-14T13:00:00Z' },
    ],
  },
  {
    id: 'TKT-007',
    title: 'Implement real-time notifications via WebSocket',
    description:
      'Add real-time push notifications for ticket updates, comments, and assignments. Users should receive in-app notifications without needing to refresh the page. Use WebSocket connection with automatic reconnection on disconnect.',
    status: 'Open',
    priority: 'High',
    assignee: users[2],
    createdBy: users[0],
    createdAt: '2024-01-12T09:00:00Z',
    updatedAt: '2024-01-12T09:00:00Z',
    tags: ['feature', 'real-time', 'websocket'],
    comments: [
      {
        id: 'c8',
        author: users[2],
        text: 'Will use Socket.io for the WebSocket implementation. Need to set up Redis pub/sub for multi-instance support.',
        createdAt: '2024-01-12T11:00:00Z',
      },
    ],
    history: [
      { action: 'Ticket created', user: users[0], date: '2024-01-12T09:00:00Z' },
    ],
  },
  {
    id: 'TKT-008',
    title: 'Add two-factor authentication support',
    description:
      'Implement TOTP-based 2FA using authenticator apps (Google Authenticator, Authy). Users should be able to enable/disable 2FA from security settings. Include backup recovery codes generation.',
    status: 'Open',
    priority: 'High',
    assignee: users[1],
    createdBy: users[0],
    createdAt: '2024-01-11T10:00:00Z',
    updatedAt: '2024-01-11T10:00:00Z',
    tags: ['security', 'auth', 'feature'],
    comments: [],
    history: [
      { action: 'Ticket created', user: users[0], date: '2024-01-11T10:00:00Z' },
    ],
  },
  {
    id: 'TKT-009',
    title: 'Fix memory leak in file upload component',
    description:
      'The file upload component creates event listeners that are never cleaned up when the component unmounts. This causes a memory leak that becomes noticeable after multiple file upload sessions in the same browser tab.',
    status: 'Closed',
    priority: 'Medium',
    assignee: users[0],
    createdBy: users[4],
    createdAt: '2024-01-08T14:00:00Z',
    updatedAt: '2024-01-09T16:00:00Z',
    tags: ['bug', 'performance', 'frontend'],
    comments: [
      {
        id: 'c9',
        author: users[0],
        text: 'Fixed by returning cleanup function from useEffect that removes event listeners. Memory profiler confirms leak is resolved.',
        createdAt: '2024-01-09T16:00:00Z',
      },
    ],
    history: [
      { action: 'Status changed to Closed',     user: users[0], date: '2024-01-09T16:00:00Z' },
      { action: 'Status changed to In Progress', user: users[0], date: '2024-01-08T15:00:00Z' },
      { action: 'Ticket created',                user: users[4], date: '2024-01-08T14:00:00Z' },
    ],
  },
  {
    id: 'TKT-010',
    title: 'Implement search with full-text indexing',
    description:
      'The current search functionality performs naive string matching on ticket titles. Need to implement full-text search using Elasticsearch or PostgreSQL full-text search to support fuzzy matching, relevance ranking, and search across description and comments.',
    status: 'Open',
    priority: 'Medium',
    assignee: users[1],
    createdBy: users[2],
    createdAt: '2024-01-10T09:00:00Z',
    updatedAt: '2024-01-10T09:00:00Z',
    tags: ['feature', 'search', 'backend', 'elasticsearch'],
    comments: [],
    history: [
      { action: 'Ticket created', user: users[2], date: '2024-01-10T09:00:00Z' },
    ],
  },
  {
    id: 'TKT-011',
    title: 'Upgrade Node.js from v16 to v20 LTS',
    description:
      'Node.js v16 reaches end of life in September 2023. Need to upgrade all services to v20 LTS. Includes updating Docker base images, CI/CD pipeline Node versions, and testing for any breaking changes in dependencies.',
    status: 'In Progress',
    priority: 'Medium',
    assignee: users[3],
    createdBy: users[3],
    createdAt: '2024-01-09T11:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
    tags: ['devops', 'maintenance', 'infrastructure'],
    comments: [
      {
        id: 'c10',
        author: users[3],
        text: 'Auth service and API gateway upgraded. Working on the notification service now. 3 of 6 services done.',
        createdAt: '2024-01-15T10:00:00Z',
      },
    ],
    history: [
      { action: 'Status changed to In Progress', user: users[3], date: '2024-01-10T09:00:00Z' },
      { action: 'Ticket created',                user: users[3], date: '2024-01-09T11:00:00Z' },
    ],
  },
  {
    id: 'TKT-012',
    title: 'Add keyboard shortcuts for power users',
    description:
      'Implement keyboard shortcuts for common actions: create ticket (C), search (⌘K), navigate tickets (J/K), mark as done (D), assign to me (M). Show shortcut hints in tooltips and add a help modal with all shortcuts.',
    status: 'Open',
    priority: 'Low',
    assignee: users[0],
    createdBy: users[0],
    createdAt: '2024-01-07T10:00:00Z',
    updatedAt: '2024-01-07T10:00:00Z',
    tags: ['feature', 'ux', 'accessibility'],
    comments: [],
    history: [
      { action: 'Ticket created', user: users[0], date: '2024-01-07T10:00:00Z' },
    ],
  },
]

export const aiResponses = {
  improve: (text) =>
    `${text
      ? `The following issue has been identified and requires resolution: ${text.slice(0, 80)}...`
      : ''
    }\n\nThis task requires immediate attention from the engineering team. A thorough investigation should be conducted to identify the root cause, assess the impact on end users, and implement a robust, long-term solution. The fix should be accompanied by comprehensive unit and integration tests to prevent regression, and the resolution should be documented in the team knowledge base for future reference.`,

  technical: (text) =>
    `**Technical Analysis:**\n\n${text || 'Issue description'}\n\n**Root Cause Investigation:**\nAnalyze the call stack, inspect relevant service logs, and review recent git commits touching the affected modules. Utilize distributed tracing (Jaeger/Zipkin) to identify the failure point in the request lifecycle.\n\n**Proposed Solution:**\nImplement defensive programming patterns with proper error boundaries, exponential backoff retry logic, and circuit breaker pattern to prevent cascading failures. Ensure idempotency where applicable.`,

  concise: (text) => {
    if (!text) return 'Issue requires investigation and resolution.'
    const words = text.split(' ')
    return words.slice(0, Math.min(20, Math.ceil(words.length * 0.4))).join(' ') + (words.length > 20 ? '.' : '')
  },

  acceptance: () =>
    `**Acceptance Criteria:**\n\n**Scenario 1: Happy Path**\n- Given the user is authenticated and on the relevant page\n- When they perform the primary action\n- Then the system responds correctly within 200ms\n- And the UI updates to reflect the new state\n\n**Scenario 2: Error Handling**\n- Given an invalid or missing input is provided\n- When the user submits the form\n- Then an appropriate error message is displayed\n- And the system logs the error for monitoring\n\n**Scenario 3: Edge Cases**\n- Given concurrent users performing the same action\n- When race conditions may occur\n- Then data integrity is maintained\n- And the user receives clear feedback`,

  steps: () =>
    `**Steps to Reproduce:**\n\n1. Navigate to the relevant section of the application\n2. Log in with a valid user account (use: test@devtrack.io / password123)\n3. Perform the triggering action as described in the issue\n4. Observe the unexpected behavior or error\n5. Check the browser DevTools console for JavaScript errors\n6. Review the Network tab for failed API requests (look for 4xx/5xx responses)\n7. Note the exact error message and stack trace\n\n**Environment:**\n- Browser: Chrome 120+ / Firefox 121+ / Safari 17+\n- OS: macOS / Windows / Linux\n- App version: Check footer or /api/version endpoint`,
}
