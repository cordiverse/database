import { Context } from 'cordis'
import Fs from '@cordisjs/fs'
import Database from '@cordisjs/database'
import SQLiteDriver from '@cordisjs/database-sqlite'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

describe('sqlite autoInc create without columns', () => {
  const ctx = new Context()

  beforeAll(async () => {
    await ctx.use(Fs)
    await ctx.use(Database)
    await ctx.use(SQLiteDriver, { path: ':memory:' })
  })

  afterAll(async () => {
    await ctx.database.stopAll()
  })

  it('inserts a row and returns the generated id', async () => {
    (ctx.database as any).extend('parent', { id: 'unsigned' }, { autoInc: true })
    const created = await ctx.database.create('parent' as never, {} as never)
    expect(created).toEqual({ id: 1 })
    expect(await ctx.database.get('parent' as never, {} as never)).toEqual([{ id: 1 }])
  })
})
