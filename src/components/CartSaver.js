import React, { useState } from 'react'

const CartSaver = () => {
    const [name, setName] = useState("")
    const [names, setNames] = useState([])
    
    const handleChange = e => setName(e.target.value)
    const handleReset = () => setName("")
    const handleCount = (nbr) => nbr.length <= 20 ? "text-emerald-600" : "text-rose-600"
    const handleSave = () => {
        if (name.trim() !== '') {
            setNames([...names, name.trim()])
            setName("")
        }
    }
    
    const handleDelete = (index) => {
        setNames(names.filter((_, i) => i !== index))
    }
    
    const handleClear = () => setNames([])

    return (
        <div className="min-h-screen bg-gradient-to-br from-stone-50 to-slate-100 flex items-center justify-center p-4 sm:p-6">
            <div className="max-w-2xl w-full space-y-6 sm:space-y-8">
                
                {/* Header */}
                <div className="text-center">
                    <h1 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-2 sm:mb-3">Cart Saver</h1>
                    <p className="text-slate-600 text-base sm:text-lg">Gérez vos noms en toute simplicité</p>
                </div>

                {/* Section de saisie */}
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 sm:p-8 shadow-xl border border-slate-200/60">
                    <div className="space-y-4 sm:space-y-6">
                        {/* Input group - Version responsive */}
                        <div className="space-y-3 sm:space-y-4">
                            <label className="block text-slate-700 font-semibold text-lg">
                                Entrez votre nom
                            </label>
                            
                            {/* Mobile: Empilement vertical */}
                            <div className="flex flex-col sm:flex-row gap-3">
                                {/* Input principal */}
                                <input 
                                    type='text' 
                                    placeholder='Votre nom ici...' 
                                    value={name} 
                                    onChange={handleChange}
                                    className="flex-1 px-4 py-3 rounded-xl border-2 border-slate-300/60 focus:border-slate-400 focus:ring-4 focus:ring-slate-400/20 transition-all duration-300 outline-none bg-white/50 text-slate-800 placeholder-slate-400 text-base sm:text-lg"
                                />
                                
                                {/* Boutons - Empilés sur mobile, côte à côte sur desktop */}
                                <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                                    <button 
                                        onClick={handleReset} 
                                        disabled={name.trim() === ''}
                                        className="flex-1 sm:flex-none px-4 sm:px-6 py-3 rounded-xl bg-slate-200 text-slate-700 font-medium hover:bg-slate-300 disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed transition-all duration-300 hover:scale-105 active:scale-95 border border-slate-300/50 text-base sm:text-lg"
                                    >
                                        Reset
                                    </button>
                                    <button 
                                        onClick={handleSave}
                                        disabled={name.trim() === ''}
                                        className="flex-1 sm:flex-none px-4 sm:px-6 py-3 rounded-xl bg-slate-800 text-white font-medium hover:bg-slate-700 disabled:bg-slate-400 disabled:cursor-not-allowed transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl text-base sm:text-lg"
                                    >
                                        Save
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Preview et compteur - Version responsive */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                            <div className="bg-slate-100/50 rounded-xl p-3 sm:p-4 border border-slate-200/40">
                                <p className="text-slate-600 text-sm font-medium mb-2">Aperçu :</p>
                                <p className="text-slate-800 text-base sm:text-lg font-semibold truncate">
                                    {name || <span className="text-slate-400 italic">Aucun nom saisi</span>}
                                </p>
                            </div>
                            <div className="bg-slate-100/50 rounded-xl p-3 sm:p-4 border border-slate-200/40">
                                <p className="text-slate-600 text-sm font-medium mb-2">Nombre de caractères :</p>
                                <p className={`text-base sm:text-lg font-bold ${handleCount(name)} transition-colors duration-300`}>
                                    {name.length} / 20
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Section liste des noms */}
                {names.length > 0 && (
                    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 sm:p-8 shadow-xl border border-slate-200/60">
                        {/* Header de la liste - Version responsive */}
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 sm:gap-0 mb-4 sm:mb-6">
                            <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
                                Noms enregistrés <span className="text-slate-600">({names.length})</span>
                            </h2>
                            <button 
                                onClick={handleClear}
                                className="w-full sm:w-auto px-4 sm:px-5 py-2 sm:py-2 rounded-xl bg-rose-100 text-rose-700 font-medium hover:bg-rose-200 transition-all duration-300 hover:scale-105 active:scale-95 border border-rose-200/60 text-base sm:text-lg"
                            >
                                Tout effacer
                            </button>
                        </div>

                        {/* Liste des noms */}
                        <div className="space-y-2 sm:space-y-3 max-h-64 sm:max-h-96 overflow-y-auto">
                            {names.map((element, i) => (
                                <div 
                                    key={i} 
                                    className="flex flex-col sm:flex-row sm:items-center justify-between p-3 sm:p-4 bg-white rounded-xl border border-slate-200/60 hover:border-slate-300/80 transition-all duration-300 hover:shadow-md group gap-2 sm:gap-0"
                                >
                                    <div className="flex items-center gap-3 sm:gap-4">
                                        <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-semibold text-xs sm:text-sm">
                                            {i + 1}
                                        </div>
                                        <span className="text-slate-800 font-medium text-base sm:text-lg break-all">
                                            {element}
                                        </span>
                                    </div>
                                    <button 
                                        onClick={() => handleDelete(i)}
                                        className="w-full sm:w-auto px-3 sm:px-4 py-2 rounded-lg bg-slate-100 text-slate-600 font-medium hover:bg-rose-100 hover:text-rose-700 transition-all duration-300 hover:scale-105 active:scale-95 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 text-sm sm:text-base"
                                    >
                                        Supprimer
                                    </button>
                                </div>
                            ))}
                        </div>

                        {/* Stats footer */}
                        <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-slate-200/40">
                            <div className="flex flex-col sm:flex-row justify-between text-slate-600 text-xs sm:text-sm gap-1 sm:gap-0">
                                <span>Total des noms : {names.length}</span>
                                <span>Caractères totaux : {names.join('').length}</span>
                            </div>
                        </div>
                    </div>
                )}

                {/* Empty state */}
                {names.length === 0 && (
                    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 sm:p-12 text-center shadow-xl border border-slate-200/60">
                        <div className="text-4xl sm:text-6xl mb-3 sm:mb-4">📝</div>
                        <h3 className="text-xl sm:text-2xl font-bold text-slate-700 mb-2">Aucun nom enregistré</h3>
                        <p className="text-slate-500 text-sm sm:text-base">Commencez par ajouter des noms ci-dessus</p>
                    </div>
                )}

                {/* Footer */}
                <div className="text-center text-slate-500 text-xs sm:text-sm">
                    <p>Cart Saver • Gestion simple et élégante</p>
                </div>
            </div>
        </div>
    )
}

export default CartSaver