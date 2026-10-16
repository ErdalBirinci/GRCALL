import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, ChevronRight, Zap, Shield, Info, Trash2 } from 'lucide-react';
import { Tooltip } from './Tooltip';
import { mockApiEngine } from '../lib/mockApiEngine';

interface HistoryItem {
  id: string;
  type: 'input' | 'output' | 'error' | 'system';
  content: string;
  isJson?: boolean;
}

const formatJson = (obj: any) => {
  const json = JSON.stringify(obj, null, 2);
  const formatted = json
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g, (match) => {
      let cls = 'text-blue-600'; // number
      if (/^"/.test(match)) {
        if (/:$/.test(match)) {
          cls = 'text-black font-bold font-display tracking-wide'; // key
        } else {
          cls = 'text-green-600'; // string
        }
      } else if (/true|false/.test(match)) {
        cls = 'text-amber-600'; // boolean
      } else if (/null/.test(match)) {
        cls = 'text-slate-600'; // null
      }
      return `<span class="${cls}">${match}</span>`;
    });
  return formatted;
};

export function Terminal({ onRemediate }: { onRemediate?: (vulnId: string) => void }) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<HistoryItem[]>([
    {
      id: '1',
      type: 'system',
      content: 'CloudComply CLI Sandbox Environment\nType "help" for a list of commands.',
    },
  ]);
  const [isProcessing, setIsProcessing] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [history]);

  const addHistory = (type: HistoryItem['type'], content: string, isJson: boolean = false) => {
    setHistory((prev) => [
      ...prev,
      { id: Date.now().toString() + Math.random(), type, content, isJson },
    ]);
  };

  
  const handleCommand = async (cmd: string) => {
    const trimmedCmd = cmd.trim();
    if (!trimmedCmd) return;

    addHistory('input', trimmedCmd);
    setIsProcessing(true);

    const pipeParts = trimmedCmd.split('|').map(s => s.trim());
    const firstCmdArgs = pipeParts[0].split(' ').filter(Boolean);
    const command = firstCmdArgs[0].toLowerCase();
    const args = firstCmdArgs;

    try {
      let outputData: any = null;
      let outputString: string | null = null;
      let isJsonOutput = false;
      let handledDirectly = false;

      switch (command) {
        case 'audit-environment':
          outputString = 'Initiating full environment audit...\n[OK] IAM Policies verified\n[OK] Network Security Groups checked\n[WARN] 1 obsolete script found in bin/\n[WARN] Unencrypted RDS instance detected\nAudit complete. Run "help" for more specific commands.';
          break;
        case 'show-status':
          outputString = 'Environment Status: ONLINE\nActive Scenario: Connected\nSystem Load: 12%\nCompliance Checks: 3 Warnings\nLast scan: 2 minutes ago';
          break;
        case 'help':
          outputString = `Available commands:
  connect-tenant                        - Connect to the sandbox tenant
  get-adusers [--filter mfa=false]      - Retrieve Azure AD users
  audit-logs                            - Fetch recent compliance audit logs
  get-cap                               - Retrieve conditional access policies
  get-tenant-config                     - Get tenant security configuration
  get-cicd-logs                         - Fetch recent CI/CD pipeline execution logs
  revoke-api-key [--key-id]             - Revoke an exposed API key
  get-oauth-apps                        - List active OAuth applications (JSON)
  get-oauth-connections                 - List active OAuth connections to the tenant
  revoke-oauth-token [--token-id]       - Revoke a specific OAuth token
  isolate-subnet [subnet-name]          - Isolate a subnet from the network
  restore-backup [--target] [--from]    - Restore a resource from backup
  rm [filename]                         - Remove a file (e.g. obsolete .sh scripts)
  clear                                 - Clear terminal history`;
          break;
        case 'rm':
          handledDirectly = true;
          const fileArg = args[1];
          if (!fileArg) {
            addHistory('error', 'Error: Please specify a file to remove (e.g. rm debug.sh).');
          } else if (fileArg.endsWith('.sh')) {
            addHistory('system', `Deleting ${fileArg}...`);
            await new Promise((res) => setTimeout(res, 500));
            addHistory('output', `SUCCESS: Obsolete pipeline script ${fileArg} securely deleted.`);
          } else {
            addHistory('system', `Deleting ${fileArg}...`);
            await new Promise((res) => setTimeout(res, 300));
            addHistory('output', `SUCCESS: ${fileArg} deleted.`);
          }
          break;
        case 'clear':
          handledDirectly = true;
          setHistory([]);
          break;
        case 'connect-tenant':
          handledDirectly = true;
          addHistory('system', 'Connecting to tenant-guid-1234-5678-90ab...');
          await new Promise((res) => setTimeout(res, 800));
          addHistory('output', 'Successfully connected to sandbox tenant (Role: Security Administrator).');
          break;
        case 'get-oauth-connections':
          handledDirectly = true;
          addHistory('system', 'Querying tenant OAuth integrations...');
          await new Promise((res) => setTimeout(res, 800));
          addHistory('output', `Active OAuth Connections:
1. Microsoft Graph (System) - Scope: User.Read
2. HRPortalApp (Internal) - Scope: Directory.Read.All
3. AnalyticsPro (Third-Party SaaS) - Scope: AuditLog.Read.All, SecurityEvents.ReadWrite.All [TOKEN_ID: tok_ap_88x22]
`);
          break;
        case 'get-oauth-apps':
          addHistory('system', 'Querying tenant OAuth applications...');
          const oauthAppsRes = await mockApiEngine.getOauthApps();
          if (oauthAppsRes.error) addHistory('error', oauthAppsRes.error);
          else {
            outputData = oauthAppsRes.data;
            isJsonOutput = true;
          }
          break;
        case 'revoke-oauth-token':
          handledDirectly = true;
          const tokenArg = args.includes('--token-id') ? args[args.indexOf('--token-id') + 1] : undefined;
          if (!tokenArg) {
            addHistory('error', 'Error: Please specify the token ID to revoke using --token-id (e.g. tok_ap_88x22).');
          } else if (tokenArg === 'tok_ap_88x22') {
            addHistory('system', `Revoking OAuth token ${tokenArg}...`);
            await new Promise((res) => setTimeout(res, 1000));
            addHistory('output', `SUCCESS: Token ${tokenArg} revoked. The compromised vendor AnalyticsPro no longer has access to the tenant.`);
            if (onRemediate) {
              onRemediate('vuln-vendor-oauth');
            }
          } else {
            addHistory('error', `Error: Token ${tokenArg} not found or invalid.`);
          }
          break;
        case 'isolate-subnet':
          handledDirectly = true;
          const subnetArg = args[1];
          if (!subnetArg) {
            addHistory('error', 'Error: Please specify the subnet or resource group to isolate (e.g. isolate-subnet db-cluster).');
          } else if (subnetArg === 'db-cluster') {
            addHistory('system', `Initiating network isolation for ${subnetArg}...`);
            await new Promise((res) => setTimeout(res, 1200));
            addHistory('output', `SUCCESS: Subnet for ${subnetArg} has been disconnected from external routing. Ransomware propagation contained.`);
          } else {
            addHistory('error', `Error: Subnet ${subnetArg} not found or invalid.`);
          }
          break;
        case 'restore-backup':
          handledDirectly = true;
          const targetIndex = args.indexOf('--target');
          const fromIndex = args.indexOf('--from');
          const target = targetIndex > -1 ? args[targetIndex + 1] : undefined;
          const fromLoc = fromIndex > -1 ? args[fromIndex + 1] : undefined;
          
          if (!target || !fromLoc) {
            addHistory('error', 'Error: Please specify target and from location (e.g. restore-backup --target db-cluster --from cold-storage).');
          } else if (target === 'db-cluster' && fromLoc === 'cold-storage') {
            addHistory('system', `Initializing bare-metal restoration for ${target} from ${fromLoc}...`);
            await new Promise((res) => setTimeout(res, 2000));
            addHistory('output', `SUCCESS: Database cluster restored from clean immutable snapshot. Ransomware infection purged.`);
            if (onRemediate) {
              onRemediate('vuln-ransomware-active');
            }
          } else {
            addHistory('error', `Error: Invalid target or backup location.`);
          }
          break;
        case 'get-cicd-logs':
          addHistory('system', 'Fetching logs for repository "log-ingest-service"...');
          const cicdRes = await mockApiEngine.getCicdLogs();
          if (cicdRes.error) addHistory('error', cicdRes.error);
          else {
            outputData = cicdRes.data;
            isJsonOutput = true;
          }
          break;
        case 'revoke-api-key':
          handledDirectly = true;
          const keyArg = args.includes('--key-id') ? args[args.indexOf('--key-id') + 1] : undefined;
          if (!keyArg) {
            addHistory('error', 'Error: Please specify the key ID to revoke using --key-id (e.g. pk_prod_99xx88zz77yy).');
          } else if (keyArg === 'pk_prod_99xx88zz77yy') {
            addHistory('system', `Revoking key ${keyArg}...`);
            await new Promise((res) => setTimeout(res, 1000));
            addHistory('output', `SUCCESS: API key ${keyArg} has been revoked and rotated.`);
            if (onRemediate) {
              onRemediate('vuln-exposed-key');
            }
          } else {
            addHistory('error', `Error: Key ${keyArg} not found or invalid.`);
          }
          break;
        case 'get-adusers':
          const filter = args.includes('--filter') ? args[args.indexOf('--filter') + 1] : undefined;
          const adRes = await mockApiEngine.getAdUsers(filter);
          if (adRes.error) addHistory('error', adRes.error);
          else {
            outputData = adRes.data;
            isJsonOutput = true;
          }
          break;
        case 'audit-logs':
          await new Promise((res) => setTimeout(res, 400));
          outputData = [
            { timestamp: new Date().toISOString(), action: 'UserLoginFailed', actor: 'unknown', target: 'admin@sandbox.local', status: 'Failure', reason: 'InvalidCredentials' },
            { timestamp: new Date(Date.now() - 3600000).toISOString(), action: 'PolicyUpdate', actor: 'admin@sandbox.local', target: 'cap-001', status: 'Success' }
          ];
          isJsonOutput = true;
          break;
        case 'get-cap':
          const capRes = await mockApiEngine.getConditionalAccessPolicies();
          if (capRes.error) addHistory('error', capRes.error);
          else {
            outputData = capRes.data;
            isJsonOutput = true;
          }
          break;
        case 'get-tenant-config':
          const configRes = await mockApiEngine.getTenantSecurityConfig();
          if (configRes.error) addHistory('error', configRes.error);
          else {
            outputData = configRes.data;
            isJsonOutput = true;
          }
          break;
        case 'get-mfa-status':
          if (!args[1]) {
            addHistory('error', 'Usage: get-mfa-status <username>');
            handledDirectly = true;
            break;
          }
          const mfaRes = await mockApiEngine.getUserMfaStatus(args[1]);
          if (mfaRes.error) addHistory('error', mfaRes.error);
          else {
            outputData = mfaRes.data;
            isJsonOutput = true;
          }
          break;
        case 'apply-scp':
          handledDirectly = true;
          addHistory('system', 'Applying Service Control Policy...');
          await new Promise((res) => setTimeout(res, 800));
          if (onRemediate) {
            onRemediate('vuln-1');
          }
          addHistory('output', 'SUCCESS: Public READ access blocked for legacy-logs-01.');
          break;
        case 'create-cap':
          handledDirectly = true;
          addHistory('system', 'Deploying Conditional Access Policy...');
          await new Promise((res) => setTimeout(res, 1200));
          if (onRemediate) {
            onRemediate('vuln-mfa-admin');
          }
          addHistory('output', 'SUCCESS: Conditional Access Policy deployed enforcing MFA for Global Administrators.');
          break;
        default:
          addHistory('error', `Command not recognized: ${command}. Type "help" for a list of commands.`);
          handledDirectly = true;
      }

      if (handledDirectly) {
        setIsProcessing(false);
        return;
      }

      // Process pipes
      for (let i = 1; i < pipeParts.length; i++) {
        const pipeArgs = pipeParts[i].split(' ').filter(Boolean);
        const pipeCmd = pipeArgs[0].toLowerCase();

        if (pipeCmd === 'filter') {
          const filterArg = pipeArgs[1];
          if (!filterArg || !filterArg.includes('=')) {
            addHistory('error', 'Error: Invalid filter syntax. Use property=value (e.g., riskLevel=high).');
            setIsProcessing(false);
            return;
          }
          const [key, value] = filterArg.split('=');

          if (outputData) {
            let items: any[] = [];
            let containerKey = '';

            if (Array.isArray(outputData)) {
              items = outputData;
            } else if (typeof outputData === 'object') {
              for (const [k, v] of Object.entries(outputData)) {
                if (Array.isArray(v)) {
                  items = v;
                  containerKey = k;
                  break;
                }
              }
            }

            if (items.length === 0 && outputData?.value && Array.isArray(outputData.value)) {
              items = outputData.value;
              containerKey = 'value';
            }

            const filtered = items.filter((item: any) => {
              const itemVal = item[key];
              if (itemVal !== undefined) {
                return String(itemVal).toLowerCase() === value.toLowerCase();
              }
              return false;
            });

            if (Array.isArray(outputData)) {
              outputData = filtered;
            } else if (containerKey) {
              outputData = { ...outputData, [containerKey]: filtered };
            } else {
              outputData = filtered; // fallback
            }
          } else if (outputString) {
            outputString = outputString.split('\n')
              .filter(line => line.toLowerCase().includes(filterArg.toLowerCase()))
              .join('\n');
          }
        } else if (pipeCmd === 'grep') {
           const grepArg = pipeArgs.slice(1).join(' ').replace(/^["']|["']$/g, '');
           if (outputData) {
              outputString = JSON.stringify(outputData, null, 2)
                 .split('\n')
                 .filter(line => line.toLowerCase().includes(grepArg.toLowerCase()))
                 .join('\n');
              outputData = null;
              isJsonOutput = false; // It's no longer structured JSON
           } else if (outputString) {
              outputString = outputString.split('\n')
                .filter(line => line.toLowerCase().includes(grepArg.toLowerCase()))
                .join('\n');
           }
        } else {
          addHistory('error', `Error: Unknown pipe command: ${pipeCmd}`);
          setIsProcessing(false);
          return;
        }
      }

      if (outputData) {
        addHistory('output', formatJson(outputData), true);
      } else if (outputString) {
        addHistory('output', outputString, false); // grep output is usually not full json format
      }

    } catch (e) {
      addHistory('error', 'An unexpected error occurred while executing the command.');
    } finally {
      setIsProcessing(false);
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isProcessing) return;
    handleCommand(input);
    setInput('');
  };

  return (
    <div className="flex flex-col h-full comic-panel overflow-hidden" onClick={() => inputRef.current?.focus()} role="region" aria-label="Cloud Shell Terminal">
      <div className="bg-yellow-100 border-b-4 border-black px-4 py-3 flex items-center gap-2">
        <TerminalIcon className="w-4 h-4 text-gray-800" />
        <span className="text-xs font-bold text-gray-900 uppercase tracking-wider">Cloud Shell</span>
      </div>
      
      <div className="flex-1 p-4 overflow-y-auto font-mono text-sm bg-black text-green-400 border-t-4 border-black" aria-live="polite" aria-atomic="false">
        {history.map((item) => (
          <div key={item.id} className="mb-2">
            {item.type === 'input' && (
              <div className="flex items-center text-black">
                <ChevronRight className="w-4 h-4 mr-1 text-blue-500 shrink-0" />
                <span className="font-bold font-display tracking-wide">{item.content}</span>
              </div>
            )}
            {item.type === 'output' && (
              <div className="pl-5 text-gray-900 whitespace-pre-wrap mt-1">
                {item.isJson ? (
                  <pre 
                    className="bg-yellow-50 p-3 rounded-lg border border-slate-100 overflow-x-auto text-[13px] leading-relaxed" 
                    dangerouslySetInnerHTML={{ __html: item.content }}
                  />
                ) : (
                  item.content
                )}
              </div>
            )}
            {item.type === 'error' && (
              <div className="pl-5 text-rose-500 whitespace-pre-wrap mt-1">
                {item.content}
              </div>
            )}
            {item.type === 'system' && (
              <div className="text-slate-600 italic whitespace-pre-wrap mb-4">
                {item.content}
              </div>
            )}
          </div>
        ))}
        {isProcessing && (
          <div className="flex items-center text-slate-600 pl-5 mt-2 animate-pulse">
            Executing...
          </div>
        )}
        <div ref={bottomRef} />
      </div>


      <div className="bg-yellow-50 border-t border-slate-100 p-3 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider flex items-center px-1 mr-1 shrink-0">Quick Actions:</span>
        <Tooltip content="Run environment audit" position="top">
          <button 
            onClick={() => {
              if (isProcessing) return;
              handleCommand('audit-environment');
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold font-display tracking-wide text-gray-900 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-colors whitespace-nowrap shadow-sm"
          >
            <Shield className="w-3.5 h-3.5" />
            audit-environment
          </button>
        </Tooltip>
        
        <Tooltip content="Check system status" position="top">
          <button 
            onClick={() => {
              if (isProcessing) return;
              handleCommand('show-status');
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold font-display tracking-wide text-gray-900 hover:bg-emerald-50 hover:text-emerald-600 hover:border-emerald-200 transition-colors whitespace-nowrap shadow-sm"
          >
            <Info className="w-3.5 h-3.5" />
            show-status
          </button>
        </Tooltip>
        
        <Tooltip content="View available commands" position="top">
          <button 
            onClick={() => {
              if (isProcessing) return;
              handleCommand('help');
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold font-display tracking-wide text-gray-900 hover:bg-slate-100 transition-colors whitespace-nowrap shadow-sm"
          >
            <Zap className="w-3.5 h-3.5" />
            help
          </button>
        </Tooltip>
        
        <Tooltip content="Clear terminal output" position="top">
          <button 
            onClick={() => {
              if (isProcessing) return;
              handleCommand('clear');
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold font-display tracking-wide text-gray-900 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 transition-colors whitespace-nowrap shadow-sm"
          >
            <Trash2 className="w-3.5 h-3.5" />
            clear
          </button>
        </Tooltip>
      </div>
      <form onSubmit={onSubmit} className="border-t border-slate-100 p-2 bg-white flex items-center shrink-0">
        <ChevronRight className="w-5 h-5 text-blue-500 shrink-0 ml-2" />
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={isProcessing}
          className="flex-1 bg-transparent border-none outline-none px-2 py-2 text-black font-mono text-sm placeholder:text-slate-600"
          placeholder="Enter command..."
          autoComplete="off"
          spellCheck="false"
        />
      </form>
    </div>
  );
}
