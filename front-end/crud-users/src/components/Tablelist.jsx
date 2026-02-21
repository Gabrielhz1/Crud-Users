export default function Tablelist() {
    return (
        <>
            <div className="overflow-x-auto mt-10">
                <table className="table">
                    
                    <thead>
                        <tr>
                            <th></th>
                            <th>Nome</th>
                            <th>Email</th>
                            <th>Profissão</th>
                            <th>Status</th>
   

                        </tr>
                    </thead>
                    <tbody>
                        
                        <tr>
                            <th>1</th>
                            <td>Marcos da silva</td>
                            <td>marcos@email.com</td>
                            <td>Lenhador</td>
                            <td>Ativo</td>
                            <td><button className="btn btn-primary">Atualizar</button></td>
                            <td><button className="btn btn-error">Deletar</button></td>
                        </tr>
                      
                        <tr className="hover:bg-base-300">
                            <th>2</th>
                            <td>Junior Marques</td>
                            
                            <td>JuniorMarques@email.com</td>
                            <td>Desenvolvedor</td>
                            <td>Ativo</td>
                            <td><button className="btn btn-primary">Atualizar</button></td>
                            <td><button className="btn btn-error">Deletar</button></td>
                        </tr>
                      
                        <tr>
                            <th>3</th>
                            <td>João Neves</td>
                            
                            <td>Joaoneves@gmail.com</td>
                            <td>Marceneiro</td>
                            <td>Ativo</td>
                            <td><button className="btn btn-primary">Atualizar</button></td>
                            <td><button className="btn btn-error">Deletar</button></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </>
    )
}