import { useState, useEffect } from 'react';
import { supabase, Product } from '../lib/supabase';

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .eq('in_stock', true)
          .order('created_at', { ascending: false });

        if (error) {
          throw error;
        }

        if (data) {
          setProducts(data as Product[]);
        }
      } catch (err: any) {
        console.error('Error fetching products:', err);
        // Provide a friendlier message for network errors
        if (err.message === 'Failed to fetch') {
           setError('Network error: Unable to connect to database. Please check your connection or ad-blocker.');
        } else {
           setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  return { products, loading, error };
}

export function useProduct(id: string) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .eq('id', id)
          .single();

        if (error) {
          throw error;
        }

        if (data) {
          setProduct(data as Product);
        }
      } catch (err: any) {
        console.error('Error fetching product:', err);
        if (err.message === 'Failed to fetch') {
           setError('Network error: Unable to connect to database. Please check your connection or ad-blocker.');
        } else {
           setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    }

    if (id) {
      fetchProduct();
    }
  }, [id]);

  return { product, loading, error };
}
