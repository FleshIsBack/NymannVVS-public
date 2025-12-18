'use client';
import Image from 'next/image';
import Map from '../../../../../public/assets/maps.png';

export default function Destination() {
  return (
    <section className="bg-gradient-to-b from-gray-50 to-transparent py-16 px-4">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <h2 className="text-3xl font-bold mb-6 text-center">
          Vi udfører alt VVS-arbejde i <br />
          <span className="text-primary">
            Svendborg, Nyborg, Ringe, Faaborg
          </span>{' '}
          og på resten af Fyn
        </h2>

        <div className="flex justify-center">
          <div className="rounded-2xl overflow-hidden max-w-md w-full">
            <Image
              src={Map}
              alt="Kort over Fyn"
              className="w-full h-auto transform transition-transform duration-700 ease-in-out hover:scale-105"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
