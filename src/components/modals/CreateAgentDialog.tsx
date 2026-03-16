import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Bot, Eye, EyeOff } from "lucide-react";

export interface CreateAgentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const CreateAgentDialog: React.FC<CreateAgentDialogProps> = ({
  open,
  onOpenChange,
}) => {
  const [teamOwner, setTeamOwner] = React.useState("dev-team");

  const [agentName, setAgentName] = React.useState("");
  const [llmApiKey, setLlmApiKey] = React.useState("");
  const [gitlabToken, setGitlabToken] = React.useState("");
  const [showLlmKey, setShowLlmKey] = React.useState(false);
  const [showGitlabToken, setShowGitlabToken] = React.useState(false);

  const handleCreate = () => {
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="
            max-w-xl border border-border/70
            bg-[var(--background)]/90
            backdrop-blur-[var(--glass-blur)]
            shadow-[var(--glow-strong)]
            rounded-3xl
            p-0
            max-h-[85vh]
            overflow-hidden
            flex flex-col
        "
      >
        <div className="h-1 w-full bg-gradient-to-r from-primary via-[var(--neon-blue)] to-[var(--neon-purple)]" />

        <div className="p-6 space-y-6 overflow-y-auto flex-1 soft-scrollbar">
          <DialogHeader className="space-y-2">
            <div className="flex items-center gap-3">
              <div
                className="
                  flex h-10 w-10 items-center justify-center rounded-2xl
                  bg-primary-soft/40 text-primary
                  shadow-[var(--glow-soft)]
                "
              >
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <DialogTitle className="text-lg font-semibold text-foreground">
                  Deploy Orchestrator
                </DialogTitle>
                <DialogDescription className="text-xs text-muted-foreground">
                  Configure infrastructure, credentials and preferences for your
                  autonomous agent.
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          <div className="space-y-4">
            {/* Agent Name */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-foreground">
                Agent Name
              </label>
              <Input
                placeholder="e.g., Python-Master"
                value={agentName}
                onChange={(e) => setAgentName(e.target.value)}
                className="bg-card/60 border border-border/70 placeholder:text-muted-foreground/70 text-sm"
              />
            </div>

            {/* LLM API Key */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-foreground">
                LLM API Key
              </label>
              <div className="relative">
                <Input
                  type={showLlmKey ? "text" : "password"}
                  placeholder="sk-..."
                  value={llmApiKey}
                  onChange={(e) => setLlmApiKey(e.target.value)}
                  className="bg-card/60 border border-border/70 placeholder:text-muted-foreground/70 text-sm pr-9"
                />
                <button
                  type="button"
                  onClick={() => setShowLlmKey((v) => !v)}
                  className="absolute inset-y-0 right-2 flex items-center justify-center text-muted-foreground/80"
                >
                  {showLlmKey ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* GitLab Token */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-foreground">
                GitLab Token
              </label>
              <div className="relative">
                <Input
                  type={showGitlabToken ? "text" : "password"}
                  placeholder="glpat-..."
                  value={gitlabToken}
                  onChange={(e) => setGitlabToken(e.target.value)}
                  className="bg-card/60 border border-border/70 placeholder:text-muted-foreground/70 text-sm pr-9"
                />
                <button
                  type="button"
                  onClick={() => setShowGitlabToken((v) => !v)}
                  className="absolute inset-y-0 right-2 flex items-center justify-center text-muted-foreground/80"
                >
                  {showGitlabToken ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Team Owner */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-foreground">
                Project
              </label>
              <Select value={teamOwner} onValueChange={setTeamOwner}>
                <SelectTrigger className="h-9 rounded-xl border border-border/70 bg-card/60 text-xs">
                  <SelectValue placeholder="Select team owner" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="dev-team">Notetaker</SelectItem>
                  <SelectItem value="ml-team">Online shop</SelectItem>
                  <SelectItem value="platform-team">Service</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter className="flex flex-col gap-2 sm:flex-row sm:justify-end">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="rounded-full border border-border/70 bg-card/60 hover:bg-card text-xs"
            >
              Cancel
            </Button>
            <Button
              onClick={handleCreate}
              className="
                rounded-full px-5 text-xs font-semibold
                bg-primary text-primary-foreground
                hover:bg-primary/90
                shadow-[0_0_20px_rgba(205,0,102,0.55)]
              "
            >
              Deploy Agent
            </Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  );
};
