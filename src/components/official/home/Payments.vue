<script setup lang="ts">
import { ArrowRightIcon, CalendarIcon, EllipsisIcon, RefreshCwIcon, SettingsIcon } from '@lucide/vue'


import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from '@/components/ui/item'
</script>

<template>
  <Card>
    <CardHeader class="flex flex-col gap-3">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#">
              Home
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <DropdownMenu>
              <DropdownMenuTrigger as-child>
                <Button
                  size="icon-sm"
                  variant="ghost"
                  aria-label="Account options"
                >
                  <component :is="EllipsisIcon" />
                  <span class="sr-only">Account options</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuGroup>
                  <DropdownMenuItem>Profile</DropdownMenuItem>
                  <DropdownMenuItem>Statements</DropdownMenuItem>
                  <DropdownMenuItem>Documents</DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Payments</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </CardHeader>
    <CardContent>
      <ItemGroup>
        <div role="listitem" class="w-full">
          <Item variant="muted" as-child>
            <a href="#">
              <ItemMedia variant="icon">
                <component :is="SettingsIcon" />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>Change transfer limit</ItemTitle>
                <ItemDescription>
                  Adjust how much you can send from your balance.
                </ItemDescription>
              </ItemContent>
              <component :is="ArrowRightIcon" />
            </a>
          </Item>
        </div>
        <div role="listitem" class="w-full">
          <Item variant="muted" as-child>
            <a href="#">
              <ItemMedia variant="icon">
                <component :is="CalendarIcon" />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>Scheduled transfers</ItemTitle>
                <ItemDescription>
                  Set up a transfer to send at a later date.
                </ItemDescription>
              </ItemContent>
              <component :is="ArrowRightIcon" />
            </a>
          </Item>
        </div>
        <div role="listitem" class="w-full">
          <Item variant="muted" as-child>
            <a href="#">
              <ItemMedia variant="icon">
                <component :is="RefreshCwIcon" />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>Recurring card payments</ItemTitle>
                <ItemDescription>
                  Manage your repeated card transactions.
                </ItemDescription>
              </ItemContent>
              <component :is="ArrowRightIcon" />
            </a>
          </Item>
        </div>
      </ItemGroup>
    </CardContent>
  </Card>
</template>
