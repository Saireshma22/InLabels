<script lang="ts">
import { updateNote } from "../api";

export let note;
export let onDelete;

let editing=false;
let title=note.title;
let content=note.content;

async function save(){
 await updateNote(note.id,{title,content});
 editing=false;
 location.reload();
}
</script>

<div class="p-4 border rounded bg-white dark:bg-gray-800">

{#if editing}

<input bind:value={title} class="border p-2 w-full mb-2"/>

<textarea bind:value={content} class="border p-2 w-full mb-2"></textarea>

<button on:click={save} class="bg-green-500 text-white px-2 py-1 mr-2">
Save
</button>

<button on:click={()=>editing=false}>
Cancel
</button>

{:else}

<h2 class="font-bold">{note.title}</h2>
<p>{note.content}</p>

<div class="mt-2 space-x-2">

<button
on:click={()=>editing=true}
class="text-blue-500"
>
Edit
</button>

<button
on:click={()=>onDelete(note.id)}
class="text-red-500"
>
Delete
</button>

</div>

{/if}

</div>