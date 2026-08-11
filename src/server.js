import express from 'express'
import cors from 'cors'
import {prisma} from './lib/prisma.ts'

const app = express()
app.use (cors())
app.use (express.json())
const port = 3000

app.get('/escuderia', async (req,res) =>{
    const getEscuderias = await prisma.escuderia.findMany({
        include: {
            piloto:true
        }
    })
    return res.status(200).json(getEscuderias)
})

app.get('/escuderia/:id/pilotos', async (req, res) =>{
    const {id} = req.params;
    try{
        const buscarescuderia = await prisma.escuderia.findUnique({
            where: {id: Number(id)}
        })
        return res.json(buscarescuderia)
    }
    catch(error){
        return res.status(404).json('Escuderia não encontrada')
    }
})


app.put('/piloto/:id', async (req, res) =>{
    const {id} = req.params;
    const {nome, numero, escuderiaid} = req.body;
    try{
        const updatepiloto = await prisma.piloto.update({
            where: {id: Number(id)},
            data: {
                nome,
                numero,
                escuderiaid: Number(escuderiaid)
            }
        });
        return res.json(updatepiloto);
    }
    catch(error){
        return res.status(400).json('Erro ao atualizar o Piloto')
    }
        });



app.put('/escuderia/:id', async (req, res) =>{
    const {id} = req.params;
    const {nome, nacionalidade} = req.body;
    try{
        const updateProduto = await prisma.escuderia.update({
            where: {id: Number(id)},
            data: {
                nome,
                nacionalidade,
            }
        });
        return res.json(updatenacionalidade);
    }
    catch(error){
        return res.status(400).json('Erro ao atualizar a nacionalidade')
    }
        });



app.post ('/escuderia', async (req, res) =>{
    const {nome, location} = req.body;
    try{
        const postescuderia = await prisma.escuderia.create({
            data: {
                nome,
                nacionalidade
            },
        })
        return res.status(201).json(postescuderia)
    }
    catch(err){
        return res.status(400).json("Erro ao cadastrar Escuderia.")
    }
})

app.post ('/piloto', async (req, res) =>{
    const {nome, numero, escuderiaid} = req.body;
    
    const postPiloto = await prisma.piloto.create({
        data: {
            nome,
            numero: Number(numero),
            escuderiaid: Number(escuderiaid)
        },
    })
    return res.status(201).json(postPiloto)
})

app.listen(port, () =>{
    console.log(`Server rodando na porta: ${port}.`)
})



app.delete('/piloto/:id', async (req, res) =>{
    const{id} = req.params;
    try{
        const deletarpiloto = await prisma.piloto.delete({
            where: {id: Number(id)}
        })
        return res.status(204).json('Piloto deletado com sucesso');
    }
    catch (error){
        return res.status(400).json('Erro ao deletar o Piloto')
    }
})

app.delete('/escuderia/:id', async (req, res) =>{
    const{id} = req.params;
    try{
        const deletarescuderia = await prisma.escuderia.delete({
            where: {id: Number(id)}
        })
        return res.status(204).json('Escuderia deletado com sucesso');
    }
    catch (error){
        return res.status(400).json('Erro ao deletar a escuderia')
    }
})

app.listen(port, () =>{
    console.log(`Server rodando na porta: ${port}.`)
})