import { useState } from 'react'
import { AutocompleteField } from '@/components'
import { getErrorMessage } from '@/utils/errors'
import { useCategories, useCreateCategory } from '../hooks/useCatalogs'

type CategoryFieldProps = {
    value: number | null
    onSelect: (id: number | null) => void
}

export const CategoryField = ({ value, onSelect }: CategoryFieldProps) => {
    const { data } = useCategories()
    const createMut = useCreateCategory()
    const [error, setError] = useState('')

    const options = (data ?? [])
        .filter((c) => !c.is_archived)
        .map((c) => ({ id: c.id, label: c.name }))

    const handleCreate = (name: string) => {
        setError('')
        createMut.mutate(name, {
            onSuccess: (category) => onSelect(category.id),
            onError: (e) => setError(getErrorMessage(e) ?? 'No se pudo crear la categoría.')
        })
    }

    return (
        <AutocompleteField
            label="Categoría"
            placeholder="Buscar o crear categoría"
            value={value}
            options={options}
            onSelect={onSelect}
            create={{ pending: createMut.isPending, error, onCreate: handleCreate }}
        />
    )
}
