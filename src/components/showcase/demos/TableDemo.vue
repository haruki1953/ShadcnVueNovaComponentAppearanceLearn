<script setup lang="ts">
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

const invoices = [
  { id: 'INV-2041', customer: '星河设计', status: '已支付', amount: '¥2,480.00', method: 'Visa •••• 4242', date: '2026-12-15' },
  { id: 'INV-2040', customer: '远山工作室', status: '待处理', amount: '¥1,260.00', method: '微信支付', date: '2026-12-14' },
  { id: 'INV-2039', customer: '白昼科技', status: '已支付', amount: '¥5,920.00', method: '对公转账', date: '2026-12-12' },
  { id: 'INV-2038', customer: '木木杂货', status: '已逾期', amount: '¥860.00', method: '支付宝', date: '2026-12-09' },
  { id: 'INV-2037', customer: '云间出版', status: '已支付', amount: '¥1,740.00', method: 'Visa •••• 1881', date: '2026-12-08' },
]

const badgeVariant: Record<string, 'secondary' | 'outline' | 'destructive'> = {
  '已支付': 'secondary',
  '待处理': 'outline',
  '已逾期': 'destructive',
}
</script>

<template>
  <div class="bg-background/80 ring-foreground/10 w-full overflow-hidden rounded-xl shadow-xs ring-1">
    <Table>
      <TableCaption class="mt-0 px-4 pb-4 text-xs">最近 5 笔交易 · 示例数据</TableCaption>
      <TableHeader>
        <TableRow class="bg-muted/40 hover:bg-muted/40">
          <TableHead class="pl-4">发票编号</TableHead>
          <TableHead>客户</TableHead>
          <TableHead>状态</TableHead>
          <TableHead class="hidden md:table-cell">支付方式</TableHead>
          <TableHead class="hidden text-right sm:table-cell">日期</TableHead>
          <TableHead class="pr-4 text-right">金额</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow v-for="invoice in invoices" :key="invoice.id">
          <TableCell class="pl-4 font-mono text-xs font-medium">{{ invoice.id }}</TableCell>
          <TableCell class="font-medium">{{ invoice.customer }}</TableCell>
          <TableCell>
            <Badge :variant="badgeVariant[invoice.status]" class="gap-1.5">
              <span
                :class="[
                  'size-1.5 rounded-full',
                  invoice.status === '已支付' ? 'bg-emerald-500' : invoice.status === '已逾期' ? 'bg-destructive' : 'bg-muted-foreground',
                ]"
              />
              {{ invoice.status }}
            </Badge>
          </TableCell>
          <TableCell class="text-muted-foreground hidden font-mono text-xs md:table-cell">{{ invoice.method }}</TableCell>
          <TableCell class="text-muted-foreground hidden font-mono text-xs sm:table-cell text-right">{{ invoice.date }}</TableCell>
          <TableCell class="pr-4 text-right font-mono text-xs font-medium tabular-nums">{{ invoice.amount }}</TableCell>
        </TableRow>
      </TableBody>
      <TableFooter>
        <TableRow class="bg-muted/50 hover:bg-muted/50">
          <TableCell colspan="5" class="pl-4 font-medium">合计（5 笔）</TableCell>
          <TableCell class="pr-4 text-right font-mono font-semibold tabular-nums">¥12,260.00</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  </div>
</template>
