import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

const repository=process.env.GITHUB_REPOSITORY||'';
const repositoryName=repository.split('/')[1]||'';
const isUserOrOrgSite=repositoryName.toLowerCase().endsWith('.github.io');
const base=process.env.GITHUB_ACTIONS==='true'&&repositoryName&&!isUserOrOrgSite?`/${repositoryName}/`:'/';

export default defineConfig({base,plugins:[react()],server:{port:5173}});
