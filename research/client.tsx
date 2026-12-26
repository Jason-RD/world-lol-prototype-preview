import * as React from 'react'
import {hydrateRoot} from 'react-dom/client'
import type {Snapshot} from './model'
import {Preview} from './Preview'
declare global {interface Window {WORLD_SNAPSHOT:Snapshot}}
const root=document.getElementById('app')!
hydrateRoot(root,React.createElement(Preview,{data:window.WORLD_SNAPSHOT,page:root.dataset.page==='wallet'?'wallet':'token'}))
