const FILE_NAME = "notes.txt";

// CREATE - Tambah catatan
async function addNote(content: string) {
  const file = Bun.file(FILE_NAME);
  const existing = (await file.exists()) ? await file.text() : "";
  const timestamp = new Date().toLocaleString();
  const note = `[${timestamp}] ${content}\n`;
  await Bun.write(FILE_NAME, existing + note);
  console.log("✔ Catatan berhasil ditambahkan");
}

// READ - Lihat catatan
async function readNotes() {
  const file = Bun.file(FILE_NAME);
  if (!(await file.exists())) {
    console.log("⚠ Belum ada catatan");
    return;
  }
  const content = await file.text();
  const lines = content.trim().split("\n").filter(Boolean);
  if (lines.length === 0) {
    console.log("⚠ Catatan kosong");
    return;
  }
  console.log("\n--- DAFTAR CATATAN ---");
  lines.forEach((line, i) => {
    console.log(`${i + 1}. ${line}`);
  });
}

// UPDATE - Ubah catatan
async function updateNote(number: number, newContent: string) {
  const file = Bun.file(FILE_NAME);
  if (!(await file.exists())) {
    console.log("❌ Tidak ada file catatan");
    return;
  }
  const content = await file.text();
  let lines = content.trim().split("\n").filter(Boolean);
  if (number < 1 || number > lines.length) {
    console.log("❌ Nomor catatan tidak valid");
    return;
  }
  const timestamp = new Date().toLocaleString();
  lines[number - 1] = `[${timestamp}] ${newContent}`;
  await Bun.write(FILE_NAME, lines.join("\n") + "\n");
  console.log(`✔ Catatan nomor ${number} diperbarui`);
}

// DELETE - Hapus catatan
async function deleteNote(number: number) {
  const file = Bun.file(FILE_NAME);
  if (!(await file.exists())) {
    console.log("❌ Tidak ada file catatan");
    return;
  }
  const content = await file.text();
  const lines = content.trim().split("\n").filter(Boolean);
  if (number < 1 || number > lines.length) {
    console.log("❌ Nomor catatan tidak valid");
    return;
  }
  const removed = lines.splice(number - 1, 1);
  await Bun.write(FILE_NAME, lines.join("\n") + "\n");
  console.log(`🗑 Catatan dihapus: ${removed}`);
}

// LOGIKA CLI
const command = Bun.argv[2];
const value = Bun.argv[3];
const extra = Bun.argv[4];

if (command === "list") {
  await readNotes();
} else if (command === "update") {
  if (value && extra) {
    await updateNote(parseInt(value), extra);
    await readNotes();
  } else {
    console.log("Gunakan: bun run index.ts update [nomor] 'isi baru'");
  }
} else if (command === "delete") {
  if (value) {
    await deleteNote(parseInt(value));
    await readNotes();
  }
} else if (command) {
  await addNote(command);
  await readNotes();
} else {
  console.log("DAILY NOTES CLI - Gunakan 'list', 'update', 'delete', atau tulis catatan langsung.");
}