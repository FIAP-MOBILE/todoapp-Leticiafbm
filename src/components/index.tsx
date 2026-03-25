import { useState } from "react";
import { TextInput, View, FlatList, Button, Text} from "react-native";

const Tasks = () => {
    const [task, setTask] = useState<string>("");
    const [tasks, setTasks] = useState<string[]>([]);

    const add = () =>{
        setTasks(previous => [...previous, task]);
        setTask("");
    }

    return(
        <View>
            <TextInput onChangeText={setTask} value={task} />
            <Button title="Adicionar" onPress={add} />
            <FlatList
            data={tasks}
            renderItem={({item}) => <Text>{item}</Text> }/>
        </View>
    )
}

export default Tasks;