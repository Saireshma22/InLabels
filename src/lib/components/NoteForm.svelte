<script lang="ts">
import { createNote } from "../api";

let title="";
let content="";

async function submit(){

 if(title.trim()==="" || content.trim()===""){
   alert("Title and Content are required");
   return;
 }

 await createNote({title,content});

 title="";
 content="";

 location.reload();
}
</script>

<div class="mt-4">

<input
placeholder="Title"
bind:value={title}
class="border p-2 w-full mb-2"
/>

<textarea
placeholder="Content"
bind:value={content}
class="border p-2 w-full mb-2"
/>

<button
on:click={submit}
class="bg-blue-500 text-white px-4 py-2 rounded"
>
Add Note
</button>

</div>