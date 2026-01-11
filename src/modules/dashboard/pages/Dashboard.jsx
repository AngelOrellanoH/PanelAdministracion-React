import { CircleCheckBig, ClipboardClock, Trash, Users2 } from "lucide-react";
import CardCompleto from "../../../components/ui/CardCompleto";
import SectionTask from "../components/SectionTask";
import SectionUser from "../components/SectionUser";
import { useTodos } from "../../todo/store/TodoContext";
import { useMemo } from "react";
import { useUsers } from "../../users/store/UsersContext";
import { useNavigate } from "react-router-dom";
import SectionDepartmentUser from "../components/SectionDepartmentUser";
import SectionPriority from "../components/SectionPriority";



const DEPARTAMENTOS = [
  { label: "Ventas", color: "text-red-500" },
  { label: "Soporte", color: "text-blue-500" },
  { label: "Operaciones", color: "text-green-500" },
  { label: "Finanzas", color: "text-yellow-500" },
  { label: "Marketing", color: "text-pink-500" },
  { label: "Recursos Humanos", color: "text-purple-500" },
  { label: "TI", color: "text-indigo-500" },
];


const Dashboard = () => {

  const {tasks} = useTodos();
  const {users} = useUsers();
  const navigate = useNavigate();

  const {total, pendientes, completos} = useMemo(() => {

    const list = tasks ?? [];
    const total = list.length;

    let pendientes = 0, completos= 0 ;

    for( const t of list) (t.estado ? completos++ : pendientes++);

    return {total, pendientes, completos}
  }, [tasks]);

  const {alta, media, baja} = useMemo(() => {

    const list = tasks ?? [];

    let alta = 0, media= 0, baja=0 ;

    for( const t of list) {
      switch(t.prioridad) {
        case "Alta": alta++; break;
        case "Baja": baja++; break;
        case "Media": media++; break;
        default: break;;
      }
    };

    return {alta, media, baja}
  }, [tasks]);

  const toTaskView = () =>{
    navigate("/tasks");
  }

  const { totalUsers, activos, inactivos } = useMemo(() => {
      let a = 0, i = 0;
      for (const t of users) (t.estado ? a++ : i++);
      return { totalUsers: users.length, activos: a, inactivos: i };
  }, [users]);

  const toUsersView = () =>{
    navigate("/users");
  }

  const dataDept = useMemo(() => {
    const counts = users.reduce((acc, u) => {
      const d = u.departamento || "Sin departamento";
      acc[d] = (acc[d] || 0) + 1;
      return acc;
    }, {});
    
    return DEPARTAMENTOS.map(({ label, color }) => ({
      label,
      color,
      count: counts[label] || 0,
    }));
  }, [users]);


  return (
    <div className="flex flex-col gap-6 w-[90%] mx-auto pt-4">
        <div className="flex flex-col justify-center items-center">
          <h1 className="text-[2.5rem] font-bold text-center">Bienvenido a tu Plataforma de Gestión</h1>
          <h3 className="text-[1.2rem] text-neutral-500 font-semibold text-center">Administra tus tareas y usuarios de manera eficiente desde un solo lugar</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6"> 
          <CardCompleto 
            titulo={"Total de Tareas"} 
            colorClass="text-neutral-800"
            Icono={CircleCheckBig} 
            valor={total} 
            descripcion={"Tareas en tu lista"}
          />
          <CardCompleto 
            titulo={"Tareas Completadas"} 
            Icono={CircleCheckBig} 
            colorClass="text-green-700"
            valor={completos} 
            descripcion={`${completos} completados`}
          />
          <CardCompleto 
            titulo={"Tareas Pendientes"} 
            Icono={ClipboardClock} 
            colorClass="text-amber-600"
            valor={pendientes} 
            descripcion={"Pendientes por completar"}
          />
          <CardCompleto 
            titulo={"Usuarios"} 
            Icono={Users2}
            colorClass="text-neutral-800"
            valor={totalUsers} 
            descripcion={"Usuarios registrados"}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SectionTask 
            total={total} 
            completos={completos} 
            toTaskView={toTaskView}
          />
          <SectionUser
            total={totalUsers}
            activos={activos}
            inactivos={inactivos}
            toUsersView={toUsersView}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          <div className="col-span-3">
            <SectionPriority alta={alta} media={media} baja={baja} total={total}></SectionPriority>
          </div>
          <div className="col-span-2">
            <SectionDepartmentUser data={dataDept}></SectionDepartmentUser>
          </div>
        </div>

    </div>
  )
}

export default Dashboard;