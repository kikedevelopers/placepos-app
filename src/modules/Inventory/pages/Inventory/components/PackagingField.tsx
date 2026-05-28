import { useState } from 'react'
import { AutocompleteField } from '@/components'
import { getErrorMessage } from '@/utils/errors'
import { usePackagings, useCreatePackaging } from '../hooks/useCatalogs'

type PackagingFieldProps = {
    value: number | null
    onSelect: (id: number | null) => void
}

export const PackagingField = ({ value, onSelect }: PackagingFieldProps) => {
    const { data } = usePackagings()
    const createMut = useCreatePackaging()
    const [error, setError] = useState('')

    const options = (data ?? [])
        .filter((p) => !p.is_archived)
        .map((p) => ({ id: p.id, label: `${p.name} (${p.value})` }))

    const handleCreate = (name: string, extra: number | null) => {
        setError('')
        createMut.mutate(
            { name, value: extra ?? 1 },
            {
                onSuccess: (packaging) => onSelect(packaging.id),
                onError: (e) => setError(getErrorMessage(e) ?? 'No se pudo crear el empaque.')
            }
        )
    }

    return (
        <AutocompleteField
            label="Empaque / Presentación"
            placeholder="Buscar o crear empaque"
            value={value}
            options={options}
            onSelect={onSelect}
            create={{
                pending: createMut.isPending,
                error,
                extra: { placeholder: 'Unidades (ej. 12)' },
                onCreate: handleCreate
            }}
        />
    )
}
