# abdul-mcp

The source of [abdulhayeedev.com](https://abdulhayeedev.com): a portfolio site that is also an MCP server, so AI assistants can ask about my work directly.

Built with Next.js (App Router), TypeScript and the Vercel MCP adapter. Deployed on Vercel from `main`.

## Connect your AI assistant

MCP endpoint: `https://abdulhayeedev.com/api/mcp`

Setup steps for Claude, ChatGPT and others are on [abdulhayeedev.com/mcp](https://abdulhayeedev.com/mcp).

## Tools

| Tool | What it returns |
| --- | --- |
| `get_profile` | Short bio and what I do |
| `get_experience` | Work history |
| `get_skills` | Skills and stack |
| `get_projects` | Projects and links |
| `get_links` | Contact and social links |
| `get_cv` | Download link for my CV |
| `get_education` | Education |
| `get_websites` | Sites I have built |
| `get_current_focus` | What I am learning and working on |
| `get_work_style` | How I like to work |
| `get_faq` | Common questions |
| `search_profile` | Search across all of the above |

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. The MCP route is `app/api/[transport]/route.ts`.

## Where things live

- `app/work/data.ts`: the projects shown on the Work page
- `app/Folders.tsx`: the project folders on the homepage
- `app/api/[transport]/route.ts`: the MCP tools
- `public/`: images, CV and static files

## Contact

Abdul Hayee, Manchester, UK. Open to freelance and remote work. [abdulhayeedev.com/contact](https://abdulhayeedev.com/contact)
