import { useParams } from 'react-router-dom';

interface StubPageProps {
  title: string;
}

export default function StubPage({ title }: StubPageProps) {
  const params = useParams();
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center py-20">
      <h1 className="apex-h1 text-[#142978] mb-4">{title}</h1>
      {Object.keys(params).length > 0 && (
        <p className="font-poppins text-[14px] text-[#545454]">
          Param\u00e8tres : {JSON.stringify(params)}
        </p>
      )}
      <p className="font-poppins text-[16px] text-[#545454] mt-4">
        Cette page est en cours de d\u00e9veloppement.
      </p>
    </div>
  );
}
