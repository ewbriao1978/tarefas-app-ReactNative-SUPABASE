import React, {use, useEffect, useState} from 'react';

import { 
  Text, 
  View, 
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet
 } from 'react-native';

 import { supabase } from './services/supabase';

export default function App() {
  const [tarefa, setTarefa] = useState('');
  const [descricao, setDescricao] = useState('');
  const [tarefas, setTarefas] = useState([]);

  async function loadTasks() {
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .order('id', { ascending: true });

    if (error) {
      console.error('Erro ao carregar tarefas:', error);
    } else {
      setTarefas(data);
    }
  }

  async function addTask() {
    if (tarefa.trim() === '' || descricao.trim() === '') {
      alert('Por favor, preencha ambos os campos.');
      return;
    }

    const { data, error } = await supabase
      .from('tasks')
      .insert([{ title: tarefa, description: descricao, done: false }])
      .select();
      
    if (error) {
      console.error('Erro ao adicionar tarefa:', error);
    } else {
      setTarefas([...tarefas, data[0]]);
      setTarefa('');
      setDescricao('');
    }
  }

  

  async function deleteTask(id) {
    const { error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Erro ao excluir tarefa:', error);
    } else {
      setTarefas(tarefas.filter(task => task.id !== id));
    }
  }
 


useEffect(() => {
  loadTasks();
}, []);


  return (
  <View style={styles.container}>
      <Text style={styles.title}>  Tarefas do Supabase </Text>
    

    <View style={styles.inputArea}>

      <TextInput 
        style={styles.input}
        placeholder='Digite a tarefa'
        value={tarefa}
        onChangeText={setTarefa}
      />

      <TextInput 
        style={styles.input}
        placeholder='Digite a descrição'
        value={descricao}
        onChangeText={setDescricao}
      />

      <TouchableOpacity style={styles.button} onPress={addTask}>
        <Text style={styles.buttonText}>Adicionar</Text>
      </TouchableOpacity>

      </View>

    <FlatList
      data={tarefas}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <View style={styles.taskItem}>
          <Text style={styles.taskText}>{item.title}</Text>
          <Text style={styles.taskText}>{item.description}</Text>
          <Text style={styles.taskText} > Realizado: {item.done ? 'Sim' : 'Não'} </Text>

          
          <TouchableOpacity onPress={() => deleteTask(item.id)}>
            <Text style={styles.deleteText}>Excluir</Text>
          </TouchableOpacity>

        </View>
        
      )}
    />

 </View>
     
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 50,
    backgroundColor: "#fff",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },

  inputArea: {
    flexDirection: "row",
    marginBottom: 20,
  },

  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginRight: 10,
  },

  button: {
    backgroundColor: "#007bff",
    paddingHorizontal: 15,
    justifyContent: "center",
    borderRadius: 8,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },

  taskItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#f1f1f1",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },

  taskText: {
    fontSize: 16,
  },

  deleteText: {
    color: "red",
    fontWeight: "bold",
  },
  
});