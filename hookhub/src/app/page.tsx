import HookGrid from '@/components/HookGrid';
import hooksData from '@/data/hooks.json';
import { Hook } from '@/types/hook';

export default function Home() {
  const hooks = hooksData.hooks as Hook[];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
              HookHub
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
              Discover Claude Code Hooks
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
              A community-driven platform for discovering, browsing, and sharing open-source Claude Code hooks.
              Find pre-built hooks to enhance your Claude Code workflows and improve productivity.
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <HookGrid hooks={hooks} />
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              © 2024 HookHub. Built for the Claude Code community.
            </p>
            <div className="mt-4 flex justify-center space-x-6">
              <a
                href="https://docs.anthropic.com/en/docs/claude-code/hooks"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
              >
                Claude Code Docs
              </a>
              <a
                href="https://github.com/hesreallyhim/awesome-claude-code"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
              >
                Awesome Claude Code
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
