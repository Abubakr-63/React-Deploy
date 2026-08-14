import { useState } from "react"
import { Button, Typography } from "@mui/material"
import { Add, AddIcCallOutlined, ArrowDropUp, ArrowUpward, MapSharp, Phone, Search, VerifiedUser } from "@mui/icons-material"
import ColorToggleButton from "./components/ToggleButton"
import BasicSelect from "./components/GroupSelect"
import Users, { API } from "./components/Users"
import FormDialog from "./components/FormDialog"
import * as React from 'react';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import axios from '../node_modules/axios/dist/esm/axios.js';

export default function App(){
   const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [city, setCity] = useState('');
  const [status, setStatus] = useState(false);
  const [file, setFile] = useState('');
  const [open, setOpen] = React.useState(false);
  const [phone, setPhone] = useState('');
  const [search, setSearch] = useState('')
  let reader;

   const handleClose = () => {
    setOpen(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const formJson = Object.fromEntries(formData.entries());
    const email = formJson.email;
    console.log(email);
    handleClose();
  };

  const ToBase64 = (e) => {
    const currentfile = e.target.files[0];
    reader = new FileReader();
    reader.readAsDataURL(currentfile)
  }

  const AddUser = (e) => {
    e.preventDefault();
    let newUser = {
      name,
      email,
      phone : +phone, 
      city,
      status : status == 'true',
      avatar : reader.result
    }
    PostUser(newUser)
  }

  async function PostUser(user){
        try {
            await axios.post(API, user);
        } catch (error) {
            console.log(error)
        }
  }
  return (
    <>
    <header className="container mx-auto flex items-center justify-between mt-10">
      <Typography variant="h5" gutterBottom>
        User List
      </Typography>
      <nav className="flex items-center gap-10">
        <Button variant="contained" onClick={() => setOpen(true)}>+ New</Button>
        <ColorToggleButton/>
      </nav>
    </header><br />
    <div className="grid grid-cols-1 md:grid-cols-3 container mx-auto gap-4 mb-8">
          <div className="relative">
            <label className="absolute -top-2 left-3 bg-white px-1 text-[11px] font-medium text-[#94A3B8] uppercase tracking-wider">Status</label>
            <select className="w-full bg-white border border-[#CBD5E1] rounded-lg px-3 py-2.5 text-sm text-[#334155] focus:outline-none focus:border-[#0084FF] cursor-pointer">
              <option value="all">All status</option>
              <option value={true}>Active</option>
              <option value={false}>Inactive</option>
            </select>
          </div>

          <div className="relative">
            <label className="absolute -top-2 left-3 bg-white px-1 text-[11px] font-medium text-[#94A3B8] uppercase tracking-wider">City</label>
            <select className="w-full bg-white border border-[#CBD5E1] rounded-lg px-3 py-2.5 text-sm text-[#334155] focus:outline-none focus:border-[#0084FF]  cursor-pointer">
              <option>All cites</option>
            </select>
          </div>

          <div className="relative">
            <label className="absolute -top-2 left-3 bg-white px-1 text-[11px] font-medium text-[#94A3B8] uppercase tracking-wider">Search</label>
            <input
            value={search}
            onInput={(e) => setSearch(e.target.value)}
              type="text" 
              placeholder="Name, email, etc..." 
              className="w-full bg-white border border-[#CBD5E1] rounded-lg pl-3 pr-10 py-2.5 text-sm text-[#334155] placeholder-[#94A3B8] focus:outline-none focus:border-[#0084FF]"
            />
            <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-[#94A3B8]">
              <Search size={16} />
            </div>
          </div>
        </div>
        <div className="container mx-auto overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E2E8F0] text-xs font-medium text-[#64748B] uppercase tracking-wider">
                <th className="py-4 px-4 font-semibold">
                  <div className="flex items-center gap-2">
                    <VerifiedUser size={14} className="text-[#94A3B8]" />
                    <span>Name</span>
                  </div>
                </th>
                <th className="py-4 px-4 font-semibold">
                  <div className="flex items-center gap-2">
                    <MapSharp size={14} className="text-[#94A3B8]" />
                    <span>Город</span>
                  </div>
                </th>
                <th className="py-4 px-4 font-semibold">
                  <div className="flex items-center gap-2 cursor-pointer hover:text-[#0F172A] transition-colors">
                    <ArrowUpward size={14} className="text-[#0084FF]" />
                    <span>Status</span>
                  </div>
                </th>
                <th className="py-4 px-4 font-semibold">
                  <div className="flex items-center gap-2">
                    <Phone size={14} className="text-[#94A3B8]" />
                    <span>Phone</span>
                  </div>
                </th>
                <th className="py-4 px-4"></th>
              </tr>
            </thead>        
              <Users/>
          </table>
        </div>
        <React.Fragment>
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Registrate</DialogTitle>
        <DialogContent>
          <DialogContentText>
            To Registarte to this website, please fill all about youself. We
            will send updates occasionally.
          </DialogContentText>
          <form onSubmit={handleSubmit} id="subscription-form">
            <TextField
            onChange={ToBase64}
              autoFocus
              value={file}
              margin="dense"
              id="name"
              name=""
              label=""
              type="file"
              fullWidth
              variant="standard"
              required
            />
            <TextField
              autoFocus
              onInput={(e) => setName(e.target.value)}
              required
              value={name}
              margin="dense"
              id="name"
              name="Name"
              label="User Name"
              type="text"
              fullWidth
              variant="standard"
            />
            <TextField
            onInput={(e) => setEmail(e.target.value)}
              autoFocus
              required
              value={email}
              margin="dense"
              id="name"
              name="email"
              label="Email Address"
              type="email"
              fullWidth
              variant="standard"
            />
            <TextField
            onInput={(e) => setCity(e.target.value)}
              autoFocus
              required
              value={city}
              margin="dense"
              id="name"
              name="City"
              label="City"
              type="text"
              fullWidth
              variant="standard"
            />
            <TextField
            onInput={(e) => setPhone(e.target.value)}
              autoFocus
              required
              value={phone}
              margin="dense"
              id="name"
              name="Phone"
              label="Phone"
              type="tel"
              fullWidth
              variant="standard"
            />
            <select
            onChange={(e) => {
              setStatus(e.target.value)
              console.log(status)
            }}
             name="select"
             required
             value={status}
             style={{border : '1px solid grey', width : '100%', marginTop : '10px', padding : '10px'}}
             >
              <option value={true}>Active</option>
              <option value={false}>Inactive</option>
             </select>
          </form>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={AddUser} type="submit" form="subscription-form">
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </React.Fragment>
    </>
  )
}