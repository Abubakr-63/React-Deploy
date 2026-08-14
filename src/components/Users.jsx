import { useEffect, useState } from "react";
import axios from '../../node_modules/axios/dist/esm/axios.js';
import { More, MoreHoriz } from "@mui/icons-material";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
export let API = 'http://localhost:3000/users';

export default function Users(){
        const [users, setUsers] = useState([])
        
        async function getUsers(){
            try {
                const {data} = await axios.get(API);
                setUsers(data)
            } catch (error) {
                console.log(error)
            }
        }
        getUsers()
        
        async function PostUser(user){
            try {
                await axios.post(API, user);
                getUsers();
            } catch (error) {
                console.log(error)
            }
        }

        async function DeleteUser(id) {
            try {
                await axios.delete(`${API}/${id}`)
            } catch (error) {
                console.log(error)
            }
        }

  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [idx, setIdx] = useState('')

  const handleMenuOpen = (event, user) => {
    setAnchorEl(event.currentTarget);
    setSelectedUser(user);
    setIdx(user.id)
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedUser(null);
  };
  const handleEdit = () => {
    handleMenuClose();
  };

  const handleDelete = () => {
    DeleteUser(idx)
  };

  const handleInfo = () => {
    handleMenuClose();
  };
    return (
        <tbody className="divide-y divide-[#F1F5F9]">
        {users.map((user, index) => (
                <tr key={index} className="hover:bg-[#F8FAFC] transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover border border-[#E2E8F0]" />
                      <div>
                        <div className="font-medium text-sm text-[#0F172A]">{user.name}</div>
                        <div className="text-xs text-[#64748B]">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-sm text-[#334155]">{user.city}</td>
                  <td className="py-3.5 px-4">
                    <span className={`inline-flex items-center justify-center px-2 py-1 rounded text-[11px] font-bold tracking-wide ${user.status ? 'bg-[#22C55E] text-white' : 'bg-[#94A3B8] text-white'}`}>
                      {user.status ? 'ACTIVE' : 'INACTIVE'}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-sm font-medium text-[#334155]">{user.phone}</td>
                  <td className="py-3.5 px-4 text-right">
                    <button onClick={(event) => handleMenuOpen(event, user)} className="text-[#CBD5E1] hover:text-[#64748B] transition-colors p-1 rounded-md">
                      <MoreHoriz size={20} />
                    </button>
                  </td>
                </tr>
              ))}
              <Menu
       anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleInfo}>Info</MenuItem>
        <MenuItem onClick={handleEdit}>Edit</MenuItem>
        <MenuItem onClick={handleDelete}>Delete</MenuItem>
      </Menu>
              </tbody>
    )
}