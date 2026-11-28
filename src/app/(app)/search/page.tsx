import { customerSampleData } from "@/components/customers/customer-sample-data";
import { invoiceDetailSampleData } from "@/components/invoices/invoice-sample-data";
import { PageHeading } from "@/components/layout/page-heading";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ErrorState } from "@/components/ui/error-state";
import { getBankTransactions } from "@/lib/bank-transactions/bank-transactions";
import { getActiveWorkspace } from "@/lib/workspaces/current-workspace";
import {
  ArrowDownLeft,
  ArrowLeftRight,
  ArrowUpRight,
  FileText,
  Search,
  UserRound,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Search",
  description: "Search FinFlow transactions, invoices, and customers.",
};

type SearchPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const rawQuery = Array.isArray(params.q) ? params.q[0] : params.q;
  const query = rawQuery?.trim().slice(0, 100) ?? "";
  const normalizedQuery = query.toLocaleLowerCase();
  const workspace = query.length >= 2 ? await getActiveWorkspace() : null;
  const transactions =
    workspace && query.length >= 2
      ? await getBankTransactions(workspace.id, { page: 1, pageSize: 10, q: query })
      : null;

  const matchingCustomers = customerSampleData.filter((customer) =>
    [customer.name, customer.contactName, customer.email].some((value) =>
      value.toLocaleLowerCase().includes(normalizedQuery),
    ),
  );
  const matchingInvoices = invoiceDetailSampleData.filter((invoice) =>
    [invoice.invoiceNumber, invoice.customerName, invoice.status, invoice.dueDate].some((value) =>
      value.toLocaleLowerCase().includes(normalizedQuery),
    ),
  );

  return (
    <section aria-labelledby="search-title" className="space-y-6">
      <PageHeading
        description={
          query.length < 2
            ? "Enter at least two characters in the search bar above."
            : `Search results for “${query}”.`
        }
        eyebrow="Find records"
        id="search-title"
        title="Search"
      />

      {query.length < 2 ? (
        <div className="flex items-center gap-3 rounded-panel border border-border bg-card p-5 text-base text-secondary-foreground">
          <Search aria-hidden="true" className="size-5 shrink-0 text-primary" />
          Use the search bar at the top of the page and press Enter.
        </div>
      ) : (
        <div className="grid gap-5 xl:grid-cols-3">
          <Card>
            <CardHeader className="border-b">
              <CardTitle as="h2" className="flex items-center gap-2">
                <ArrowLeftRight aria-hidden="true" className="size-5 text-primary" /> Transactions
              </CardTitle>
              <p className="text-sm text-secondary-foreground">
                {transactions ? `${transactions.totalItems} matches` : "Workspace data"}
              </p>
            </CardHeader>
            <CardContent className="space-y-3">
              {workspace && transactions === null ? (
                <ErrorState description="Transaction search is temporarily unavailable." />
              ) : !workspace ? (
                <p className="text-sm leading-6 text-secondary-foreground">
                  No active workspace is connected for transaction search.
                </p>
              ) : transactions.data.length === 0 ? (
                <p className="text-sm leading-6 text-secondary-foreground">
                  No transactions match this search.
                </p>
              ) : (
                transactions.data.map((transaction) => {
                  const inflow = BigInt(transaction.amountMinorUnits) > 0n;

                  return (
                    <Link
                      className="flex items-start gap-3 rounded-control border border-border p-3 transition-colors hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      href={`/transactions/${transaction.id}`}
                      key={transaction.id}
                    >
                      {inflow ? (
                        <ArrowDownLeft aria-hidden="true" className="mt-0.5 size-5 text-success" />
                      ) : (
                        <ArrowUpRight aria-hidden="true" className="mt-0.5 size-5 text-primary" />
                      )}
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-semibold text-foreground">
                          {transaction.description}
                        </span>
                        <span className="mt-1 block text-sm text-secondary-foreground">
                          {transaction.bankAccount.name} · {transaction.transactionDate}
                        </span>
                      </span>
                    </Link>
                  );
                })
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="border-b">
              <CardTitle as="h2" className="flex items-center gap-2">
                <FileText aria-hidden="true" className="size-5 text-primary" /> Invoices
              </CardTitle>
              <p className="flex items-center gap-2 text-sm text-secondary-foreground">
                {matchingInvoices.length} matches <Badge variant="outline">Sample data</Badge>
              </p>
            </CardHeader>
            <CardContent className="space-y-3">
              {matchingInvoices.length === 0 ? (
                <p className="text-sm leading-6 text-secondary-foreground">
                  No sample invoices match this search.
                </p>
              ) : (
                matchingInvoices.map((invoice) => (
                  <Link
                    className="block rounded-control border border-border p-3 transition-colors hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    href={`/invoices/${invoice.id}`}
                    key={invoice.id}
                  >
                    <span className="block font-semibold text-foreground">
                      {invoice.invoiceNumber}
                    </span>
                    <span className="mt-1 block text-sm text-secondary-foreground">
                      {invoice.customerName} · {invoice.status} · Due {invoice.dueDate}
                    </span>
                  </Link>
                ))
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="border-b">
              <CardTitle as="h2" className="flex items-center gap-2">
                <UserRound aria-hidden="true" className="size-5 text-primary" /> Customers
              </CardTitle>
              <p className="flex items-center gap-2 text-sm text-secondary-foreground">
                {matchingCustomers.length} matches <Badge variant="outline">Sample data</Badge>
              </p>
            </CardHeader>
            <CardContent className="space-y-3">
              {matchingCustomers.length === 0 ? (
                <p className="text-sm leading-6 text-secondary-foreground">
                  No sample customers match this search.
                </p>
              ) : (
                matchingCustomers.map((customer) => (
                  <Link
                    className="block rounded-control border border-border p-3 transition-colors hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    href={`/customers/${customer.id}`}
                    key={customer.id}
                  >
                    <span className="block font-semibold text-foreground">{customer.name}</span>
                    <span className="mt-1 block text-sm text-secondary-foreground">
                      {customer.contactName} · {customer.email}
                    </span>
                  </Link>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </section>
  );
}
