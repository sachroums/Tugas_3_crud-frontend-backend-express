const express = require('express')
const path = require('path')
const app = express()
const port = 3000

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

let data = []
let id = 1

// FRONTEND
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'))
})

// READ
app.get('/mahasiswa', (req, res) => {
  res.json(data)
})

// CREATE
app.post('/mahasiswa', (req, res) => {
  data.push({ id: id++, nama: req.body.nama })
  res.json({ message: "Data ditambahkan" })
})

// UPDATE
app.put('/mahasiswa/:id', (req, res) => {
  const index = data.findIndex(d => d.id == req.params.id)
  data[index].nama = req.body.nama
  res.json({ message: "Data diupdate" })
})

// DELETE
app.delete('/mahasiswa/:id', (req, res) => {
  data = data.filter(d => d.id != req.params.id)
  res.json({ message: "Data dihapus" })
})

app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`)
})
