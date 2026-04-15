import type { MessageDictionary } from "@/messages/tr";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function ApiFeaturesCard({ dict }: { dict: MessageDictionary }) {
  const rows = dict.account.endpoints;
  return (
    <Card className="prp-card-elevated border-border/70 ring-0">
      <CardHeader>
        <CardTitle className="font-heading text-lg">{dict.account.apiTitle}</CardTitle>
        <CardDescription>{dict.account.apiDescription}</CardDescription>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border/80 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              <th className="py-2 pr-3">{dict.account.apiColMethod}</th>
              <th className="py-2 pr-3">{dict.account.apiColPath}</th>
              <th className="py-2">{dict.account.apiColDesc}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={`${row.method}-${row.path}`}
                className="border-b border-border/40 last:border-0"
              >
                <td className="py-2 pr-3 font-mono text-xs text-primary">{row.method}</td>
                <td className="py-2 pr-3 font-mono text-xs text-foreground">{row.path}</td>
                <td className="py-2 text-muted-foreground">{row.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-4 text-xs text-muted-foreground">{dict.account.apiBaseNote}</p>
      </CardContent>
    </Card>
  );
}
