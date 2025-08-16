import {
  useAddTodoMutation,
  useDeleteImageMutation,
  useDeleteTodoMutation,
  useGetTodoByIdQuery,
  useGetTodoQuery,
} from "./api/TodoApi";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import Button from "@mui/material/Button";
import React, { useState } from "react";
import { Card, CardContent, CardMedia,Typography,CardActions, Modal,  TextField,} from "@mui/material";

const App = () => {
  const [idX, setIdX] = useState(null);
  const { data } = useGetTodoQuery();
  const [deleteImage] = useDeleteImageMutation();
  const { data: dataById } = useGetTodoByIdQuery(idX, { skip: !idX });

  const [state, setState] = useState({ right: false });
  const [addTodo] = useAddTodoMutation();
  const [deleteTodo] = useDeleteTodoMutation();


  const [openAdd, setOpenAdd] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [editData, setEditData] = useState(null);

  const toggleDrawer = (anchor, open) => (event) => {
    if (
      event.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    ) {
      return;
    }
    setState({ ...state, [anchor]: open });
  };

  function handleAddSubmit(e) {
    e.preventDefault();
    let formData = new FormData();
    formData.append("Name", e.target["name"].value);
    formData.append("Description", e.target["desc"].value);
    formData.append("Images", e.target["images"].files[0]);
    addTodo(formData);
    setOpenAdd(false);
    e.target.reset();
  }

  function handleEditSubmit(e) {
    e.preventDefault();
    let formData = new FormData();
    formData.append("Name", e.target["name"].value);
    formData.append("Description", e.target["desc"].value);
    if (e.target["images"].files[0]) {
      formData.append("Images", e.target["images"].files[0]);
    }
   
    console.log("EDIT DATA", formData);
    setOpenEdit(false);
    e.target.reset();
  }

  const list = (anchor) => (
    <Box sx={{ width: 500, p: 2 }}>
      <Typography variant="h5">{dataById?.data?.name}</Typography>
      <Typography variant="body1" sx={{ mb: 2 }}>
        {dataById?.data?.description}
      </Typography>
      {dataById?.data?.images?.map((img) => (
        <Box key={img.id} sx={{ mb: 2 }}> 
        <img className="w-[100px]" src={`http://37.27.29.18:8001/images/${img.imageName}`} alt=""/>
          <Button variant="outlined" color="error" size="small" sx={{ ml: 1 }}  onClick={() => deleteImage(img.id)}> Delete </Button>
        </Box>
      ))}
    </Box>
  );

  return (
    <Box sx={{ p: 3 }}>
    
      <h1 className="text-[45px] font-medium text-center"><em>ToDo List</em></h1>
      <Button variant="contained" onClick={() => setOpenAdd(true)} sx={{ mb: 3 }}> Add Todo</Button>


    
      <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, 300px)", gap: 3,}}>
        {data?.data?.map((todo) => (
          <Card key={todo.id} sx={{ maxWidth: 300, borderRadius: 3, boxShadow: 3 }}>
            {todo.images?.length > 0 && (
              <CardMedia component="img"  image={`http://37.27.29.18:8001/images/${todo.images[0].imageName}`} alt={todo.name} className="w-[50px] h-[100px]"/>
            )}
            <CardContent>
              <Typography variant="h6">{todo.name}</Typography>
              <Typography variant="body2" color="text.secondary"> {todo.description}</Typography>
            </CardContent>
            <CardActions>
              <Button size="small" color="error" onClick={() => deleteTodo(todo.id)}> Delete</Button>
              <Button size="small" onClick={() => { setEditData(todo); setOpenEdit(true); }}> Edit</Button>
              <Button size="small" onClick={() => setIdX(todo.id)} onClickCapture={toggleDrawer("right", true)}> Info</Button>
            </CardActions>
          </Card>
        ))}
      </Box>




      <Drawer anchor="right" open={state["right"]} onClose={toggleDrawer("right", false)} >{list("right")}</Drawer>

      <Modal open={openAdd} onClose={() => setOpenAdd(false)}>
        <Box
          component="form"
          onSubmit={handleAddSubmit}
          sx={{
            p: 3,
            bgcolor: "white",
            borderRadius: 2,
            maxWidth: 400,
            mx: "auto",
            mt: "10%",
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          <Typography variant="h6">Add Todo</Typography>
          <TextField name="name" label="Name" required />
          <TextField name="desc" label="Description" required />
          <input name="images" type="file" />
          <Button type="submit" variant="contained"> Save</Button>
        </Box>
      </Modal>

    
      <Modal open={openEdit} onClose={() => setOpenEdit(false)}>
        <Box
          component="form"
          onSubmit={handleEditSubmit}
          sx={{
            p: 3,
            bgcolor: "white",
            borderRadius: 2,
            maxWidth: 400,
            mx: "auto",
            mt: "10%",
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          <Typography variant="h6">Edit Todo</Typography>
          <TextField
            name="name"
            label="Name"
            defaultValue={editData?.name}
            required
          />
          <TextField
            name="desc"
            label="Description"
            defaultValue={editData?.description}
            required
          />
          <input name="images" type="file" />
          <Button type="submit" variant="contained"> Update</Button>
        </Box>
      </Modal>
    </Box>
  );
};

export default App;
