import {useState} from 'react';
import {
  Archive,
  Inbox,
  LogOut,
  Moon,
  PenSquare,
  Send,
  Sun,
  FileText,
} from 'lucide-react';
import {DemoLogo} from './DemoLogo';

interface DemoInboxViewProps {
  email: string;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onLogout: () => void;
}

type FolderId = 'inbox' | 'drafts' | 'sent' | 'archive';

interface DemoMessage {
  id: string;
  folder: FolderId;
  sender: string;
  subject: string;
  date: string;
  preview: string;
  body: string;
}

const SAMPLE_MESSAGES: DemoMessage[] = [
  {
    id: 'welcome',
    folder: 'inbox',
    sender: 'Demo Workspace',
    subject: 'Welcome to your demo inbox',
    date: 'Today',
    preview: 'You are signed in to the local UI preview workspace.',
    body: 'This is a sample message inside the local demo workspace. No password was sent, stored, or verified against an external server.\n\nUse the folders on the left to switch views, toggle between dark and light themes in the top bar, or click Log out to return to the sign-in screen.',
  },
  {
    id: 'tips',
    folder: 'inbox',
    sender: 'Interface Guide',
    subject: 'Theme and layout preview notes',
    date: 'Today',
    preview: 'Try switching between light and dark themes at any time.',
    body: 'The sign-in screen and this workspace share the same color tokens for both dark and light modes. Everything runs strictly in memory inside your browser session.',
  },
];

const FOLDERS: {id: FolderId; label: string; Icon: typeof Inbox}[] = [
  {id: 'inbox', label: 'Inbox', Icon: Inbox},
  {id: 'drafts', label: 'Drafts', Icon: FileText},
  {id: 'sent', label: 'Sent', Icon: Send},
  {id: 'archive', label: 'Archive', Icon: Archive},
];

export function DemoInboxView({
  email,
  theme,
  onToggleTheme,
  onLogout,
}: DemoInboxViewProps) {
  const [activeFolder, setActiveFolder] = useState<FolderId>('inbox');
  const [selectedId, setSelectedId] = useState<string>('welcome');
  const [composing, setComposing] = useState(false);

  const folderMessages = SAMPLE_MESSAGES.filter(
    (msg) => msg.folder === activeFolder,
  );
  const selectedMessage =
    folderMessages.find((msg) => msg.id === selectedId) ??
    folderMessages[0] ??
    null;

  return (
    <div
      className="flex min-h-screen w-full flex-col transition-colors duration-200"
      style={{backgroundColor: 'var(--page-bg)', color: 'var(--text-primary)'}}
    >
      {/* Top header */}
      <header
        className="flex items-center justify-between gap-4 border-b px-5 py-3.5 sm:px-7"
        style={{
          backgroundColor: 'var(--card-bg)',
          borderColor: 'var(--modal-border)',
        }}
      >
        <DemoLogo />

        <div className="flex items-center gap-3">
          <span
            className="hidden max-w-[240px] truncate text-[13.5px] sm:inline"
            style={{color: 'var(--text-secondary)'}}
            title={email}
          >
            {email}
          </span>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
            }
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-[8px] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              color: 'var(--text-primary)',
              outlineColor: 'var(--label-focus)',
            }}
          >
            {theme === 'dark' ? (
              <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
            ) : (
              <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-[8px] px-3 text-[13.5px] font-medium whitespace-nowrap transition-all hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              backgroundColor: 'var(--accent-bg)',
              color: 'var(--accent-text)',
              outlineColor: 'var(--label-focus)',
            }}
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            <span>Log out</span>
          </button>
        </div>
      </header>

      {/* Main workspace */}
      <div className="flex flex-1 flex-col md:flex-row">
        {/* Sidebar */}
        <aside
          className="flex w-full flex-col gap-4 border-b p-4 md:w-[230px] md:border-r md:border-b-0"
          style={{
            backgroundColor: 'var(--card-bg)',
            borderColor: 'var(--modal-border)',
          }}
        >
          <button
            type="button"
            onClick={() => setComposing((prev) => !prev)}
            className="inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-[8px] px-4 text-[14px] font-medium whitespace-nowrap transition-all hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              backgroundColor: 'var(--accent-bg)',
              color: 'var(--accent-text)',
              outlineColor: 'var(--label-focus)',
            }}
          >
            <PenSquare className="h-4 w-4" aria-hidden="true" />
            <span>New message</span>
          </button>

          <nav aria-label="Mail folders" className="flex gap-1 md:flex-col">
            {FOLDERS.map(({id, label, Icon}) => {
              const isActive = activeFolder === id;
              const count = SAMPLE_MESSAGES.filter((m) => m.folder === id).length;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setActiveFolder(id);
                    setComposing(false);
                  }}
                  className="flex flex-1 cursor-pointer items-center justify-between rounded-[8px] px-3 py-2 text-[14px] transition-colors md:w-full md:flex-none focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    backgroundColor: isActive
                      ? 'var(--page-bg)'
                      : 'transparent',
                    color: isActive
                      ? 'var(--link-color)'
                      : 'var(--text-secondary)',
                    fontWeight: isActive ? 500 : 400,
                    outlineColor: 'var(--label-focus)',
                  }}
                >
                  <span className="inline-flex items-center gap-2.5 whitespace-nowrap">
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{label}</span>
                  </span>
                  {count > 0 && (
                    <span
                      className="text-[12px] tabular-nums"
                      style={{color: 'var(--text-muted)'}}
                    >
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Message list + preview pane */}
        <main className="grid flex-1 grid-cols-1 lg:grid-cols-[320px_1fr]">
          {/* List column */}
          <div
            className="border-b lg:border-r lg:border-b-0"
            style={{
              backgroundColor: 'var(--card-bg)',
              borderColor: 'var(--modal-border)',
            }}
          >
            <div
              className="border-b px-5 py-3.5 text-[14px] font-medium capitalize"
              style={{
                borderColor: 'var(--modal-border)',
                color: 'var(--text-primary)',
              }}
            >
              {activeFolder}
            </div>

            {folderMessages.length === 0 ? (
              <div
                className="px-5 py-10 text-center text-[13.5px]"
                style={{color: 'var(--text-muted)'}}
              >
                No messages in {activeFolder}.
              </div>
            ) : (
              <div>
                {folderMessages.map((msg) => {
                  const isSelected = selectedMessage?.id === msg.id && !composing;
                  return (
                    <button
                      key={msg.id}
                      type="button"
                      onClick={() => {
                        setSelectedId(msg.id);
                        setComposing(false);
                      }}
                      className="block w-full cursor-pointer border-b px-5 py-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
                      style={{
                        backgroundColor: isSelected
                          ? 'var(--page-bg)'
                          : 'transparent',
                        borderColor: 'var(--modal-border)',
                        outlineColor: 'var(--label-focus)',
                      }}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span
                          className="truncate text-[14px] font-medium"
                          style={{color: 'var(--text-primary)'}}
                        >
                          {msg.sender}
                        </span>
                        <span
                          className="shrink-0 text-[12px] tabular-nums"
                          style={{color: 'var(--text-muted)'}}
                        >
                          {msg.date}
                        </span>
                      </div>
                      <p
                        className="mt-1 truncate text-[13.5px]"
                        style={{color: 'var(--text-primary)'}}
                      >
                        {msg.subject}
                      </p>
                      <p
                        className="mt-0.5 truncate text-[12.5px]"
                        style={{color: 'var(--text-muted)'}}
                      >
                        {msg.preview}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Reading / compose pane */}
          <div className="p-6 sm:p-8">
            {composing ? (
              <div
                className="max-w-[640px] rounded-[10px] border p-6"
                style={{
                  backgroundColor: 'var(--card-bg)',
                  borderColor: 'var(--modal-border)',
                }}
              >
                <h1
                  className="text-[17px] font-medium"
                  style={{color: 'var(--text-primary)'}}
                >
                  New message (Demo)
                </h1>
                <p
                  className="mt-2 text-[14px] leading-relaxed"
                  style={{color: 'var(--text-secondary)'}}
                >
                  Composing and sending messages are disabled in this local UI
                  preview. Select a message on the left to return to reading view.
                </p>
                <button
                  type="button"
                  onClick={() => setComposing(false)}
                  className="mt-5 h-9 cursor-pointer rounded-[8px] px-4 text-[13.5px] font-medium transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    backgroundColor: 'var(--page-bg)',
                    color: 'var(--link-color)',
                    outlineColor: 'var(--label-focus)',
                  }}
                >
                  Close
                </button>
              </div>
            ) : selectedMessage ? (
              <article className="max-w-[680px]">
                <h1
                  className="text-[20px] font-semibold tracking-[-0.015em]"
                  style={{color: 'var(--text-primary)'}}
                >
                  {selectedMessage.subject}
                </h1>
                <div
                  className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 border-b pb-4 text-[13px]"
                  style={{
                    borderColor: 'var(--modal-border)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <span style={{color: 'var(--text-primary)'}}>
                    {selectedMessage.sender}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>To {email}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{selectedMessage.date}</span>
                </div>
                <p
                  className="mt-5 whitespace-pre-line text-[15px] leading-[1.65]"
                  style={{color: 'var(--text-secondary)'}}
                >
                  {selectedMessage.body}
                </p>
              </article>
            ) : (
              <div
                className="flex h-full min-h-[200px] items-center justify-center text-[14px]"
                style={{color: 'var(--text-muted)'}}
              >
                Select a folder with messages to preview.
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
