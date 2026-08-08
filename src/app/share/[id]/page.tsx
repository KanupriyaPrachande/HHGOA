import { Metadata } from 'next';
import Link from 'next/link';

type Props = {
  params: { id: string };
};

export async function generateMetadata(
  { params }: Props
): Promise<Metadata> {
  const { id } = params;
  
  try {
    const imageUrl = Buffer.from(id, 'base64url').toString('utf-8');
    
    // Ensure it's a valid URL, otherwise fallback
    new URL(imageUrl);

    return {
      title: 'HH Goa 2026',
      description: 'Check out my HH Goa 2026 badge! #FrameInGoa',
      openGraph: {
        title: 'HH Goa 2026',
        description: 'Check out my HH Goa 2026 badge! #FrameInGoa',
        images: [
          {
            url: imageUrl,
            width: 1080,
            height: 1080, // Approximate for PFP, will still render fine for CARD
            alt: 'HH Goa 2026 Badge',
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title: 'HH Goa 2026',
        description: 'Check out my HH Goa 2026 badge! #FrameInGoa',
        images: [imageUrl],
      },
    };
  } catch {
    return {
      title: 'HH Goa 2026',
    };
  }
}

export default function SharePage({ params }: Props) {
  const { id } = params;
  let imageUrl = '';
  try {
    imageUrl = Buffer.from(id, 'base64url').toString('utf-8');
  } catch {
    // ignore
  }

  return (
    <div className="min-h-screen bg-hhgoa-sand flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-4xl font-black text-hhgoa-teal mb-4">HH GOA 2026</h1>
      {imageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img 
          src={imageUrl} 
          alt="Shared Badge" 
          className="w-full max-w-md rounded-2xl shadow-2xl mb-8"
        />
      )}
      <Link 
        href="/"
        className="bg-hhgoa-orange text-white px-8 py-4 rounded-full font-bold shadow-lg hover:bg-[#E64A19] transition-colors"
      >
        Make Your Own
      </Link>
    </div>
  );
}
