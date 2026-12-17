<script setup lang="ts">
import { ArrowRightIcon, CircleAlertIcon, LockIcon } from '@lucide/vue'


import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from '@/components/ui/item'
</script>

<template>
  <Card>
    <CardHeader>
      <CardTitle>Account Access</CardTitle>
      <CardDescription>
        Update your credentials or re-authenticate.
      </CardDescription>
    </CardHeader>
    <CardContent>
      <FieldGroup>
        <Field>
          <FieldLabel for="email-address">
            Email Address
          </FieldLabel>
          <Input
            id="email-address"
            type="email"
            placeholder="artist@studio.inc"
          />
        </Field>
        <Field>
          <div class="flex items-center justify-between">
            <FieldLabel for="current-password">
              Current Password
            </FieldLabel>
            <a
              href="#"
              class="text-xs font-medium tracking-wider text-muted-foreground uppercase hover:text-foreground"
            >
              Forgot?
            </a>
          </div>
          <Input
            id="current-password"
            type="password"
            placeholder="••••••••••••••••••••••••"
          />
        </Field>
      </FieldGroup>
    </CardContent>
    <CardFooter class="flex-col gap-4">
      <Button class="w-full">
        <component :is="LockIcon" />
        Update Security
      </Button>
      <Item variant="muted" as-child>
        <a href="#">
          <ItemMedia variant="icon">
            <component :is="CircleAlertIcon" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Danger Zone</ItemTitle>
            <ItemDescription class="line-clamp-1">
              Archive account and remove catalog
            </ItemDescription>
          </ItemContent>
          <component :is="ArrowRightIcon" />
        </a>
      </Item>
    </CardFooter>
  </Card>
</template>
