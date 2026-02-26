export function primeraLetraMayuscula(){
    return {
        name:'primera-letra-mayuscula',
        message:'La primera letra debe ser mayuscula',
        test:(valor:string|undefined)=>{
            if(valor && valor.length>0){
        const primeraLetra=valor.substring(0,1);
        return primeraLetra===primeraLetra.toLocaleUpperCase();
            }
  return true;
        }

    }
}

export function validarFecha(){
    return {
    name:'fecha-actual',
    message:'La fecha de nacimiento no debe ser mayor a fecha actual',
    test:(valor:string | undefined)=>{
         if (!valor) return true;
    const fechaIngresada = new Date(valor);
    const hoy = new Date();

     fechaIngresada.setHours(0, 0, 0, 0);
      hoy.setHours(0, 0, 0, 0);

      return fechaIngresada <= hoy;

    }
    }
}