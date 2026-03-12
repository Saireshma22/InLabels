<script lang="ts">
import { onMount } from "svelte";
import { getNotes } from "./lib/api";


const API = "https://69b25fe7e06ef68ddd94d0c8.mockapi.io/api/notes"; // replace with your MockAPI URL

let notes: any[] = [];
let title = "";
let content = "";
let search = "";
let dark = false;

async function loadNotes() {
  const res = await fetch(API);
  notes = await res.json();
}

onMount(loadNotes);

async function addNote() {
  if (!title || !content) return;

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title,
      content,
      createdAt: new Date().toISOString()
    })
  });

  title = "";
  content = "";
  loadNotes();
}

async function removeNote(id: string) {
  await fetch(`${API}/${id}`, { method: "DELETE" });
  loadNotes();
}

function toggleDark() {
  dark = !dark;
}
</script>

<style>
.container{
  max-width:600px;
  margin:auto;
  padding:20px;
  font-family:Arial;
}

.note{
  border:1px solid #ccc;
  padding:10px;
  margin-bottom:10px;
  border-radius:6px;
}

input, textarea{
  width:100%;
  padding:8px;
  margin-bottom:10px;
}

button{
  padding:8px 12px;
  margin-top:5px;
}

.dark{
  background:#111;
  color:white;
}
</style>

<div class="container {dark ? 'dark' : ''}">


<button on:click={toggleDark}>
Toggle Dark Mode
</button>

<h1>Notes App</h1>

<input
placeholder="Search"
bind:value={search}
/>

{#if notes.length === 0}
<p>No notes available</p>
{/if}

{#each notes.filter(n => n.title?.toLowerCase().includes(search.toLowerCase())) as note}
<div class="note">

<h3>{note.title}</h3>

<p>{note.content}</p>

<button on:click={() => removeNote(note.id)}>
Delete
</button>

</div>
{/each}

<h3>Add Note</h3>

<input
placeholder="Title"
bind:value={title}
/>

<textarea
placeholder="Content"
bind:value={content}
></textarea>

<button on:click={addNote}>
Add Note
</button>

</div>