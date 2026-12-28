import { Writable } from 'svelte/store';
import { Live2DController } from './Live2DController.svelte';
export declare function provideControllerContext(): Writable<Live2DController | undefined>;
export declare function getControllerContext(): Writable<Live2DController | undefined>;
